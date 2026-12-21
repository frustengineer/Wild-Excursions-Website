import fs from 'node:fs';
import vm from 'node:vm';

const source = process.argv[2] || 'dist/_redirects';
const output = process.argv[3] || 'cloudfront-routing.js';
const rules = fs.readFileSync(source, 'utf8').replace(/^\uFEFF/, '')
  .split(/\r?\n/).map(line => line.trim())
  .filter(line => line && !line.startsWith('#')).map(line => {
    const fields = line.split(/\s+/);
    if (fields.length !== 3) throw Error('Unsupported redirect: ' + line);
    return fields;
  });

const expectedInfrastructure = new Set([
  'http://www.wildexcursions.in/* https://wildexcursions.in/:splat 301!',
  'https://www.wildexcursions.in/* https://wildexcursions.in/:splat 301!',
  'http://wildexcursions.in/* https://wildexcursions.in/:splat 301!',
  '/sightings https://sightings.wildexcursions.in/sightings 200',
  '/sightings/* https://sightings.wildexcursions.in/sightings/:splat 200'
]);
const exact = Object.create(null);
const patterns = new Map();
const dates = [];
const expired = Object.create(null);
const ordinary = new Map();
let typo = false;
const checks = [];

for (const [from, to, status] of rules) {
  if (expectedInfrastructure.delete([from, to, status].join(' '))) continue;

  if (from === '/tours/karanhdhla/*' && to === '/tours/umred-karhandla/:splat' && status === '301') {
    typo = true;
    checks.push(['/tours/karanhdhla/example/', '/tours/umred-karhandla/example/', 301]);
    continue;
  }
  const pattern = from.match(/^\/tours\/([a-z0-9-]+)\/:tour\/:date(\/\*)?$/);
  if (pattern && to === '/tours/' + pattern[1] + '/' && status === '301') {
    const set = patterns.get(pattern[1]) || new Set();
    set.add(pattern[2] ? 'splat' : 'exact');
    patterns.set(pattern[1], set);
    continue;
  }
  if (!/^\/(?!\/)[^\s*:?#[\]]*$/.test(from) ||
      !/^\/(?!\/)[^\s]*$/.test(to) || !['301', '302'].includes(status) ||
      /^\/(?:sightings(?:\/|$)|\.netlify\/functions\/)/.test(from)) {
    throw Error('Unsupported Netlify redirect: ' + [from, to, status].join(' '));
  }
  if (ordinary.has(from) && JSON.stringify(ordinary.get(from)) !== JSON.stringify([to, status])) {
    throw Error('Conflicting redirects for ' + from);
  }
  ordinary.set(from, [to, status]);
  checks.push([from, to, Number(status)]);
}
if (expectedInfrastructure.size) {
  throw Error('Infrastructure rules changed; review CloudFront origins and canonical redirects: ' +
    [...expectedInfrastructure].join('; '));
}

for (const [park, set] of patterns) {
  if (set.size !== 2) throw Error('Missing paired wildcard rules for ' + park);
  for (const tail of ['/sample/date', '/sample/date/', '/sample/date/more']) {
    checks.push(['/tours/' + park + tail, '/tours/' + park + '/', 301]);
  }
}

for (const [from, [to, status]] of ordinary) {
  const m = from.match(/^(\/tours\/[^/]+\/[^/]+)\/([a-z]{3}-\d{1,2}-\d{4})\/?$/);
  if (m && status === '301' && to === m[1] + '/' &&
      ordinary.get(m[1] + '/' + m[2])?.join(' ') === to + ' 301' &&
      ordinary.get(m[1] + '/' + m[2] + '/')?.join(' ') === to + ' 301') {
    if (from.endsWith('/')) continue;
    let i = dates.indexOf(m[2]);
    if (i < 0) { i = dates.length; dates.push(m[2]); }
    if (i > 1024) throw Error('Too many date codes; migrate to CloudFront KeyValueStore.');
    expired[m[1]] = (expired[m[1]] || '') + String.fromCharCode(65 + i);
  } else {
    exact[from] = status === '301' ? to : [to, 302];
  }
}

const code = '// Generated from dist/_redirects; do not edit directly.\n' +
  'var exact=' + JSON.stringify(exact) + ';\n' +
  'var dates=' + JSON.stringify(dates) + ';\n' +
  'var expired=' + JSON.stringify(expired) + ';\n' +
  'var parks=' + JSON.stringify([...patterns.keys()]) + ';\n' +
  'var typo=' + JSON.stringify(typo) + ';\n' +
  String.raw`
function withQuery(location, request) {
  var qs = request.querystring || {}, parts = [];
  for (var key in qs) {
    var item = qs[key], values = item.multiValue || [item];
    for (var i = 0; i < values.length; i++) parts.push(key + "=" + values[i].value);
  }
  if (!parts.length) return location;
  var hash = location.indexOf("#");
  var fragment = hash < 0 ? "" : location.substring(hash);
  var path = hash < 0 ? location : location.substring(0, hash);
  return path + (path.indexOf("?") < 0 ? "?" : "&") +
    parts.join("&").replace(/[\r\n]/g,function(c){return c === "\r" ? "%0D" : "%0A";}) + fragment;
}
function redirect(location, status, request) {
  return {statusCode:status,statusDescription:status===302?"Found":"Moved Permanently",
    headers:{location:{value:withQuery(location,request)}}};
}
function handler(event) {
  var request=event.request,uri=request.uri;
  if(uri==="/sightings" || uri.indexOf("/sightings/")===0 ||
     uri.indexOf("/.netlify/functions/")===0) return request;
  if(request.method!=="GET" && request.method!=="HEAD") return request;
  var host=request.headers.host;
  if(host && host.value.toLowerCase()==="www.wildexcursions.in")
    return redirect("https://wildexcursions.in"+uri,301,request);
  var rule=exact[uri];
  if(rule) return typeof rule==="string"?redirect(rule,301,request):redirect(rule[0],rule[1],request);
  var old="/tours/karanhdhla/";
  if(typo && uri.indexOf(old)===0) return redirect("/tours/umred-karhandla/"+uri.substring(old.length),301,request);
  var park=uri.match(/^\/tours\/([^/]+)\/[^/]+\/[^/]+(?:\/.*)?$/);
  if(park && parks.indexOf(park[1])>=0) return redirect("/tours/"+park[1]+"/",301,request);
  var dated=uri.match(/^(\/tours\/[^/]+\/[^/]+)\/([a-z]{3}-\d{1,2}-\d{4})\/?$/);
  if(dated){
    var i=dates.indexOf(dated[2]),group=expired[dated[1]];
    if(i>=0 && group && group.indexOf(String.fromCharCode(65+i))>=0) return redirect(dated[1]+"/",301,request);
  }
  if(uri.charAt(uri.length-1)==="/") request.uri+="index.html";
  else if(uri.substring(uri.lastIndexOf("/")+1).indexOf(".")<0) request.uri+="/index.html";
  return request;
}
`;

const bytes = Buffer.byteLength(code, 'utf8');
if (bytes > 10240) throw Error('CloudFront code is ' + bytes + ' bytes (limit 10240); migrate redirects to KeyValueStore.');
const handler = vm.runInNewContext(code + '\nhandler');
function invoke(uri, method='GET', host='d327b7pbb64qkw.cloudfront.net', querystring={}) {
  return handler({request:{uri,method,headers:{host:{value:host}},querystring,cookies:{}}});
}
for (const [from, to, status] of checks) {
  const response = invoke(from);
  if (response.statusCode !== status || response.headers?.location?.value !== to)
    throw Error('Redirect test failed for ' + from);
}
for (const [uri, want] of [['/','/index.html'], ['/404.html','/404.html'],
  ['/some-normal-page/','/some-normal-page/index.html'],
  ['/sightings/','/sightings/'],['/.netlify/functions/submit-enquiry','/.netlify/functions/submit-enquiry']]) {
  if (invoke(uri).uri !== want) throw Error('Routing test failed: ' + uri);
}
if (invoke('/','GET','www.wildexcursions.in').headers.location.value !== 'https://wildexcursions.in/')
  throw Error('Canonical redirect test failed');
if (invoke('/.netlify/functions/submit-enquiry','POST').uri !== '/.netlify/functions/submit-enquiry')
  throw Error('Enquiry routing test failed');
if (!checks.length) throw Error('No redirect tests were generated.');
fs.writeFileSync(output, code);
console.log('Validated ' + checks.length + ' redirect cases; generated ' + bytes + ' bytes: ' + output);

