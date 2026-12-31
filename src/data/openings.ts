/**
 * Open jobs on /careers/. Add one and it appears on the page; take it out when it is filled.
 * Leave the list empty when nothing is open. No JobPosting schema here on purpose: Google
 * allows it only on a page about one single job, not on a list.
 */
export interface Opening {
  title: string;
  /** City, e.g. "Nagpur". */
  place: string;
  type: 'Full time' | 'Part time' | 'Internship' | 'Freelance';
  experience: string;
  text: string;
  duties: string[];
  needs: string[];
}

export const openings: Opening[] = [
  {
    title: 'Sales Executive', place: 'Nagpur', type: 'Full time', experience: '1+ years of experience',
    text: 'You are the first voice a guest hears, long before they hear the forest.',
    duties: ['Answer enquiries by phone, WhatsApp and email', 'Suggest the right park, dates and stay for each guest', 'Send clear quotes and follow up until the trip is booked'],
    needs: ['At least one year of work in sales', 'You listen before you sell'],
  },
  {
    title: 'Operations Executive', place: 'Nagpur', type: 'Full time', experience: '1+ years of experience',
    text: 'When a guest says everything just worked, that was you.',
    duties: ['Book safaris, stays and transfers', 'Check every detail with lodges and drivers before a guest arrives', 'Help guests quickly when a plan changes on the road'],
    needs: ['At least one year of work in operations', 'You stay calm and check things twice'],
  },
  {
    title: 'Social Media Manager', place: 'Nagpur', type: 'Full time', experience: '1+ years of experience',
    text: 'You make someone stop scrolling and start dreaming of the jungle.',
    duties: ['Plan and post on our social media pages', 'Turn safari photos and videos into short stories and reels', 'Reply to comments and messages'],
    needs: ['At least one year of managing social media pages', 'Links to pages or posts you have worked on'],
  },
  {
    title: 'Web Development Intern', place: 'Nagpur', type: 'Internship', experience: 'No experience asked',
    text: 'Learn by working on a real website that real travellers use every day.',
    duties: ['Help build and update pages on this website', 'Test pages on phones and computers', 'Find and fix small problems'],
    needs: ['You know the basics of HTML, CSS and JavaScript', 'Something you have built, however small'],
  },
];
