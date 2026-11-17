export type NewsSection = {
  heading: string;
  paragraphs: string[];
};

export type NewsPost = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  img: string;
  imageAlt: string;
  date?: string;
  intro: string;
  facts: string[];
  sections: NewsSection[];
};

export const currentAppeal = {
  title: "Resources for Badumeh School",
  school: "Badumeh Lower Basic School, The Gambia",
  description: "The school where Nice to be Nice began in 2013 still needs essential learning resources. This appeal funds the items its pupils and teachers need most.",
  raised: 4192,
  target: 4000,
  donors: 43,
  updated: "November 2026",
  img: "/img/nicecover.jpg",
};

export const newsPosts: NewsPost[] = [
  {
    slug: "uk-charity-status",
    tag: "Announcement",
    title: "Nice to be Nice achieves UK charity status",
    description: "A new phase of our story: formal charity status gives our long-term commitment to Gambian education a lasting foundation.",
    img: "/site-assets/9e6dc03793297614.webp",
    imageAlt: "Gambian school children in uniform",
    intro: "What began with two travellers and a box of crayons in 2013 is now Nice to be Nice CIO, registered with the Charity Commission for England and Wales.",
    facts: ["Registered charity no. 1213147", "Non-religious organisation", "Supporting education in The Gambia"],
    sections: [
      {
        heading: "A formal home for a long-held promise",
        paragraphs: [
          "For years, our supporters have helped schools with meals, uniforms, books, equipment and building projects. Becoming a registered charity places that work and its future legacy on a more formal standing.",
          "Our charitable purpose is to prevent and relieve poverty and advance the education of pupils in The Gambia by assisting with facilities, resources, equipment and funding.",
        ],
      },
      {
        heading: "The same kindness, continued",
        paragraphs: [
          "The way we work remains rooted in long-term relationships with headteachers, school committees and communities. Schools tell us what is holding pupils back, and our supporters help provide the practical answer.",
          "Thank you to everyone who has donated, fundraised, volunteered or shared our story. Charity status is a milestone made possible by that continued kindness.",
        ],
      },
    ],
  },
  {
    slug: "st-pauls-safeguarding",
    tag: "Safeguarding",
    title: "St Paul's security & safeguarding update",
    description: "Why secure gates, boundaries and facilities matter for pupils, school property and peace of mind.",
    img: "/site-assets/f2640892b8a86d55.webp",
    imageAlt: "School security and safeguarding work at St Paul's",
    intro: "A safe school is about more than what happens inside a classroom. Pupils also need secure boundaries, working facilities and protection for the resources their education depends on.",
    facts: ["Secure school boundaries", "Working toilet facilities", "Protection for school equipment"],
    sections: [
      {
        heading: "The problem the school identified",
        paragraphs: [
          "Missing gates, stolen toilet doors and unsecured boundaries were putting pupils and property at risk. These practical problems could disrupt daily school life and undo investments made in learning equipment.",
          "The safeguarding response focused on the physical weaknesses around the site rather than a one-off repair to a single entrance.",
        ],
      },
      {
        heading: "Practical protection",
        paragraphs: [
          "Strengthened access points, reinforced perimeter areas and replacement doors help staff manage the site and give pupils more secure facilities.",
          "This work sits alongside the charity's wider investment at St Paul's: water, electricity, books, computers and classroom space are all more valuable when the school can keep them safe.",
        ],
      },
    ],
  },
  {
    slug: "school-library",
    tag: "Education",
    title: "Expanding minds — our school library",
    description: "A former storeroom at St Paul's has become a working library with curriculum books and reading for pleasure.",
    img: "/img/kids_with_supplies.jpg",
    imageAlt: "Children with school books and supplies",
    intro: "Books turn a classroom lesson into something a child can revisit, practise and enjoy independently. At St Paul's, a storeroom has been transformed into a place for exactly that.",
    facts: ["Hundreds of books", "Maths curriculum set", "Donations from UK supporters and schools"],
    sections: [
      {
        heading: "From storage to shared learning",
        paragraphs: [
          "The library brought hundreds of books together in a space pupils can use. Its shelves include a full set of Maths curriculum books donated by Brompton Academy, alongside reading books that help children build confidence beyond a single lesson.",
          "A library gives teachers more ways to support different abilities and gives pupils the freedom to discover subjects and stories for themselves.",
        ],
      },
      {
        heading: "Part of a bigger reading effort",
        paragraphs: [
          "Across our partner schools, supporters have helped provide more than 3,000 textbooks and reading books, as well as exercise books and pens for everyday classwork.",
          "The aim is not simply to fill shelves. It is to make reading, practice and curiosity a normal part of each child's school day.",
        ],
      },
    ],
  },
  {
    slug: "keeping-students-safe",
    tag: "Security",
    title: "Keeping students safe",
    description: "New doors, strengthened gates and reinforced boundaries help protect pupils and the facilities they use.",
    img: "/site-assets/fe74cfc06460be3e.webp",
    imageAlt: "Pupils inside a school classroom",
    intro: "Donors helped turn the safeguarding priorities identified at St Paul's into practical improvements around the school site.",
    facts: ["New toilet doors and padlocks", "Strengthened front and rear gates", "Reinforced perimeter walls"],
    sections: [
      {
        heading: "Work around the whole site",
        paragraphs: [
          "New toilet doors and padlocks restored privacy and security to essential facilities. Strengthened front and rear gates improved control over access, while reinforced perimeter walls addressed vulnerable points around the boundary.",
          "Each improvement answers a specific issue identified at the school, forming one joined-up effort to keep students and school property safer.",
        ],
      },
      {
        heading: "Protecting every investment",
        paragraphs: [
          "Security also protects the books, computers, water systems and electrical equipment that donors have funded. A secure site helps those resources remain available to pupils year after year.",
          "It is a reminder that life-changing education work includes the less visible jobs as well as the exciting openings and celebrations.",
        ],
      },
    ],
  },
  {
    slug: "water-for-all",
    tag: "Water",
    title: "Water for all",
    description: "A water tower, solar pump and piping now provide safe water for students, staff and the wider community.",
    img: "/img/water-project.webp",
    imageAlt: "The school water project in The Gambia",
    intro: "Reliable water changes the rhythm of a school day. It supports drinking, washing, cleaning and the basic conditions pupils need to learn comfortably.",
    facts: ["Water tower installed", "Solar-powered pumping", "Benefits beyond the school gates"],
    sections: [
      {
        heading: "A reliable supply",
        paragraphs: [
          "The project at St Paul's combined a water tower, pump and piping to create a dependable supply for students and staff. Solar power means the system uses The Gambia's abundant sunshine rather than depending entirely on mains power.",
          "Safe water also supports hygiene across the school's facilities, making it an important companion to the toilet and safeguarding improvements.",
        ],
      },
      {
        heading: "A community resource",
        paragraphs: [
          "The supply benefits the wider community as well as the school, extending the value of a single practical project beyond the classroom.",
          "This is the kind of lasting infrastructure our appeals are designed to deliver: something the school asked for, installed on site and useful every day.",
        ],
      },
    ],
  },
  {
    slug: "powering-learning",
    tag: "Electricity",
    title: "Powering learning at St Paul's",
    description: "Every building wired for fans, lighting, security and the equipment teachers and pupils need.",
    img: "/img/electricity-st-pauls-gambia.webp",
    imageAlt: "Electrical installation work at St Paul's School",
    intro: "Electricity makes other educational investments possible. Lights, fans, laptops and printers all depend on safe, reliable power reaching the rooms where they are used.",
    facts: ["Every building wired", "Lighting and ceiling fans", "Power for laptops and printers"],
    sections: [
      {
        heading: "Power throughout the school",
        paragraphs: [
          "The electrical project connected every building at St Paul's, installing ceiling fans, internal and external lighting, security lights and power points throughout.",
          "Fans and lighting improve everyday learning conditions, while exterior and security lighting supports the school's wider safeguarding work.",
        ],
      },
      {
        heading: "Ready for digital learning",
        paragraphs: [
          "Power points across the site mean donated laptops and printers can become working classroom tools rather than equipment stored away.",
          "Together with the school's laptops and library, this infrastructure helps pupils build practical skills they can carry into further education and work.",
        ],
      },
    ],
  },
  {
    slug: "new-classroom-st-pauls",
    tag: "Classrooms",
    title: "A new classroom at St Paul's",
    description: "Funded entirely by donors, this £12,000 project is our first fully project-managed classroom build.",
    img: "/img/new-classroom-gambia-school.webp",
    imageAlt: "The new classroom at St Paul's School",
    date: "November 2024",
    intro: "A classroom is a promise that more children will have space to learn. At St Paul's in Sanyang, donors turned that promise into a completed building.",
    facts: ["£12,000 project", "Entirely donor-funded", "First fully project-managed classroom build"],
    sections: [
      {
        heading: "From a costed plan to a finished room",
        paragraphs: [
          "The project was costed at £12,000 before the appeal began, giving supporters a clear target and a specific result to work towards. Donors funded the build entirely.",
          "It became Nice to be Nice's first fully project-managed classroom build — a significant step from providing resources to delivering major school infrastructure.",
        ],
      },
      {
        heading: "Space that keeps giving",
        paragraphs: [
          "Unlike a single delivery of supplies, a classroom becomes part of the school's daily life for years. It provides a dedicated place for teaching, learning and the relationships that help children thrive.",
          "The project joins wider improvements at St Paul's including electricity, water, security, books and computers: separate appeals combining to strengthen the whole school.",
        ],
      },
    ],
  },
];

export function getNewsPost(slug: string) {
  return newsPosts.find((post) => post.slug === slug);
}
