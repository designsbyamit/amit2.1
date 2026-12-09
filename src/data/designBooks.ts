// Resources · Design Books: the thirteen books, in Amit's order. Descriptions are plain summaries of what each book covers.

export interface Book { title: string; by: string; about: string }

export const books: Book[] = [
  { title: 'Universal Principles of Design', by: 'William Lidwell, Kritina Holden and Jill Butler', about: 'An illustrated reference of design principles, each explained on a page or two with examples.' },
  { title: 'The Design of Everyday Things', by: 'Don Norman', about: 'Why ordinary things are hard to use and how affordances, feedback and mental models make them easier.' },
  { title: 'Sprint', by: 'Jake Knapp, with John Zeratsky and Braden Kowitz', about: 'A five-day process for answering a big question through design, prototyping and testing with customers.' },
  { title: 'Atomic Habits', by: 'James Clear', about: 'How small changes in habits compound, and how to design your environment so good habits are easy.' },
  { title: 'Nudge', by: 'Richard Thaler and Cass Sunstein', about: 'How the way choices are presented shapes decisions, and how to design choice architecture well.' },
  { title: 'Million Dollar Weekend', by: 'Noah Kagan', about: 'A practical guide to starting a business by testing an idea quickly and asking people for money.' },
  { title: 'How to Make Sense of Any Mess', by: 'Abby Covert', about: 'Information architecture for everyone: a way to untangle confusing things by naming the mess and shaping it.' },
  { title: 'Shape Up', by: 'Ryan Singer', about: 'A way of shaping, betting on and building work in six-week cycles, written by Basecamp.' },
  { title: 'Org Design for Design Orgs', by: 'Peter Merholz and Kristin Skinner', about: 'How to structure design teams, with models for roles, leadership and how design connects to the business.' },
  { title: 'The Effective Executive', by: 'Peter Drucker', about: 'What makes a leader effective: managing time, focusing on contribution and making decisions that count.' },
  { title: 'The Culture Code', by: 'Daniel Coyle', about: 'What makes groups work well: building safety, sharing vulnerability and establishing purpose.' },
  { title: 'Creative Confidence', by: 'Tom Kelley and David Kelley', about: 'How to unlock the creative ability people already have, through small steps and design thinking.' },
  { title: 'The Creative Act: A Way of Being', by: 'Rick Rubin', about: 'Reflections on creative work as a way of living: attention, process, and getting out of your own way.' },
]
