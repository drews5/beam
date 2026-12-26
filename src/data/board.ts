export interface BoardMember {
  name: string;
  role: string;
  email?: string;
  bio?: string;
}

/* Class years are left out on purpose so the bios do not go stale each fall. */
export const board: BoardMember[] = [
  {
    name: 'Sophia Lancaster',
    role: 'President',
    email: 'lanca095@umn.edu',
    bio: 'Sophia is majoring in Marketing with a minor in Business Analytics at the Carlson School of Management, along with a second major in Strategic Communication at the Hubbard School of Journalism. She is a member of Delta Sigma Pi, a professional business fraternity, and Vocal U, an a cappella group on campus. She has always been interested in how arts, entertainment and music meet business, so she co-founded BEAM to give students an inside look at that side of the industry.',
  },
  {
    name: 'Drew Scheid',
    role: 'Vice President',
    email: 'schei468@umn.edu',
    bio: 'Drew is majoring in Management Information Systems and Business Analytics at the Carlson School of Management. He is also involved with the Carlson Business Board, the CoMIS international case competition and Vocal U A Cappella. Outside of student organizations he loves game nights with friends, discovering restaurants and finding new hobbies. He helped start BEAM to connect business with creativity, and to help students follow their interests in entertainment, arts and music while getting practical business experience.',
  },
  {
    name: 'Ananya Sarangalwar',
    role: 'Treasurer',
    email: 'saran053@umn.edu',
    bio: 'Ananya is majoring in Finance and Business Analytics with a minor in Business Law at the Carlson School of Management. She is part of Delta Sigma Pi, Business Board, the undergraduate student government and the Carlson Consulting Enterprise. She has been interested in the performing arts since she was young and is passionate about supporting artists and performers. As a co-founder of BEAM, she looks forward to meeting students who share those interests.',
  },
  {
    name: 'Sophie Sullivan',
    role: 'Vice President of Events',
    email: 'sull1244@umn.edu',
    bio: 'Sophie is majoring in Economics and Art History with a minor in Museum and Curatorial Studies. BEAM bridges her two majors, and she wants to bring a fine arts and museum perspective to the club. Her hobbies include reading, rock climbing and going to art museums.',
  },
  {
    name: 'Emma Vasa',
    role: 'Vice President of Communications',
    email: 'vasa0029@umn.edu',
    bio: 'Emma studies English and Strategic Communication. Music and the arts have played a major role in her life since she was young, and she sees BEAM as a way to meet people who share that passion while learning about the entertainment industry. She is usually outdoors camping, hiking, trail running or hammocking, and also loves reading, bouldering and baking banana bread.',
  },
  { name: 'Sophie Nemo', role: 'Vice President of Graphic Design' },
];
