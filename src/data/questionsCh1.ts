import type { QuizQuestion } from "../types";

export const CHAPTER_1_QUESTIONS: QuizQuestion[] = [
  // ==========================================
  // TRUE / FALSE (30 Questions)

  {
    id: "ch1-tf-01",
    chapterId: 1,
    type: "tf",
    prompt:
      "Network & System administration is unusual as an engineering discipline because it addresses both computer technology and human users on an equal basis.",
    answer: true,
    explanation:
      "Slide 2 explicitly states that Network & System administration addresses both the technology of computer systems and the users of the technology on an equal basis.",
    slideRef: "Slide 2",
  },
  {
    id: "ch1-tf-02",
    chapterId: 1,
    type: "tf",
    prompt:
      "System and Network administration only concerns installing operating systems and hardware; user behavior has no effect on system reliability.",
    answer: false,
    explanation:
      "Slides 2 and 8 emphasize keeping systems running despite user activities that tend to cause failures, and state that administration is not just about installing operating systems.",
    slideRef: "Slides 2, 8",
  },
  {
    id: "ch1-tf-03",
    chapterId: 1,
    type: "tf",
    prompt:
      'A "System" is defined as an integration of independent subsystems that work with specific performances to attain the same goal.',
    answer: true,
    explanation:
      "Slide 3 defines a System as the combination/integration of subsystems (independent objects) having specific performances to attain the same goal.",
    slideRef: "Slide 3",
  },
  {
    id: "ch1-tf-04",
    chapterId: 1,
    type: "tf",
    prompt:
      "Users and network expertise (the network administrator) are considered constituent objects of a network system alongside hardware and software resources.",
    answer: true,
    explanation:
      "Slide 3 lists the four objects that constitute a network system: Users, Hardware resources, Software resources, and Network expertise/Network administrator.",
    slideRef: "Slide 3",
  },
  {
    id: "ch1-tf-05",
    chapterId: 1,
    type: "tf",
    prompt:
      "Network administration monitors the delivery of text data only and does not cover voice or video traffic.",
    answer: false,
    explanation:
      "Slide 4 states that network administration monitors the delivery of information including data, voice, and video across a network.",
    slideRef: "Slide 4",
  },
  {
    id: "ch1-tf-06",
    chapterId: 1,
    type: "tf",
    prompt:
      "Network administration is responsible for both wired and wireless local area networks connecting a company to remote networks and the Internet.",
    answer: true,
    explanation:
      "Slide 4 states it includes responsibility for both wired and wireless LANs that connect the company network to remote networks and the Internet.",
    slideRef: "Slide 4",
  },
  {
    id: "ch1-tf-07",
    chapterId: 1,
    type: "tf",
    prompt:
      "Physical network design is one of the key responsibilities of a network/system administrator.",
    answer: true,
    explanation:
      "Slide 5 explicitly highlights that physical network design is one key responsibility of a network/system administrator.",
    slideRef: "Slide 5",
  },
  {
    id: "ch1-tf-08",
    chapterId: 1,
    type: "tf",
    prompt:
      "A good network design focuses solely on current needs and intentionally avoids accommodating future upgrades or expansions to minimize initial cost.",
    answer: false,
    explanation:
      "Slide 6 notes that the network administrator chooses a design so that it can accommodate future needs, upgrades, and expansions.",
    slideRef: "Slide 6",
  },
  {
    id: "ch1-tf-09",
    chapterId: 1,
    type: "tf",
    prompt:
      "Choosing between 568-A and 568-B standards is part of cable layout decisions when designing high-speed backbones.",
    answer: true,
    explanation:
      'Slide 6 lists "The cable layout to create high speed backbones (568-A or B standard)" as a network architecture decision.',
    slideRef: "Slide 6",
  },
  {
    id: "ch1-tf-10",
    chapterId: 1,
    type: "tf",
    prompt:
      "For every network, there should be at least one network administrator available at all times during normal working hours and for emergency calls.",
    answer: true,
    explanation:
      "Slide 7 states that for each network there should be at least one network administrator available at all times during normal working hours and emergency call.",
    slideRef: "Slide 7",
  },
  {
    id: "ch1-tf-11",
    chapterId: 1,
    type: "tf",
    prompt:
      "Network administrators are exempt from Wireless LAN Policies if they only manage wired servers.",
    answer: false,
    explanation:
      "Slide 7 states that network administrators must adhere to all relevant universal IT policies, specifically listing Network Connection, Wireless LAN, Monitoring, Network Security, and Network Access Policies.",
    slideRef: "Slide 7",
  },
  {
    id: "ch1-tf-12",
    chapterId: 1,
    type: "tf",
    prompt:
      "According to Chapter 1, Active Directory is used to manage network accounts and provides utilities for registered users and computers.",
    answer: true,
    explanation:
      "Slide 8 notes that Active Directory is used to manage network accounts and provides network utilities for users and computers registered in the network.",
    slideRef: "Slide 8",
  },
  {
    id: "ch1-tf-13",
    chapterId: 1,
    type: "tf",
    prompt:
      "Basic network/system administration tasks can be categorized into four main groups: Accounts, Security, Performance, and Marketing.",
    answer: false,
    explanation:
      "Slide 9 categorizes basic tasks into 3 categories: Managing network accounts, Managing network security, and Managing network performance.",
    slideRef: "Slide 9",
  },
  {
    id: "ch1-tf-14",
    chapterId: 1,
    type: "tf",
    prompt:
      "Assigning allow and deny access rights to users is a subtask of managing network accounts.",
    answer: true,
    explanation:
      "Slide 9 lists creating, deleting, and renaming accounts plus assigning access rights (allow & deny policies) under managing network accounts.",
    slideRef: "Slide 9",
  },
  {
    id: "ch1-tf-15",
    chapterId: 1,
    type: "tf",
    prompt:
      "Network security only involves protecting digital files on servers; protecting physical cables and server hardware is outside its scope.",
    answer: false,
    explanation:
      "Slides 10–11 state there are two types of network security: Physical security (cables, servers, hardware) and Data security (network data and software resources).",
    slideRef: "Slides 10–11",
  },
  {
    id: "ch1-tf-16",
    chapterId: 1,
    type: "tf",
    prompt:
      "Estimating the financial loss caused by a threat is one of the four checklist points in network security planning.",
    answer: true,
    explanation:
      'Slide 10 includes "What is the estimated financial loss due to the threat or challenges?" as the fourth security planning checklist item.',
    slideRef: "Slide 10",
  },
  {
    id: "ch1-tf-17",
    chapterId: 1,
    type: "tf",
    prompt:
      "Retrieving data from storage in the event of data loss is part of managing network security.",
    answer: true,
    explanation:
      "Slide 10 explicitly includes retrieving data from storage in the event of data loss under managing network security.",
    slideRef: "Slide 10",
  },
  {
    id: "ch1-tf-18",
    chapterId: 1,
    type: "tf",
    prompt:
      "Managing network performance involves verifying the proper working of network interface cards, connectivity devices, and computers.",
    answer: true,
    explanation:
      "Slide 11 defines managing network performance as verifying the proper working of network devices such as network cards, connectivity devices, and computers.",
    slideRef: "Slide 11",
  },
  {
    id: "ch1-tf-19",
    chapterId: 1,
    type: "tf",
    prompt:
      "Modifications made to a network should only be documented once a year during annual audits.",
    answer: false,
    explanation:
      "Slide 12 states that any modification made to the network should be documented immediately.",
    slideRef: "Slide 12",
  },
  {
    id: "ch1-tf-20",
    chapterId: 1,
    type: "tf",
    prompt:
      "Proper network documentation must record the IP address and operating system of each computer on the network.",
    answer: true,
    explanation:
      "Slide 12 lists computer type, assigned computer name, IP address, operating system, and network design/topology map as required documentation items.",
    slideRef: "Slide 12",
  },
  {
    id: "ch1-tf-21",
    chapterId: 1,
    type: "tf",
    prompt:
      "IP addresses and subnet masks can only be assigned dynamically using a DHCP server; static manual configuration is unsupported in administered networks.",
    answer: false,
    explanation:
      "Slide 13 states that IP addresses and subnet masks can be assigned either manually using static configuration or dynamically using a DHCP server.",
    slideRef: "Slide 13",
  },
  {
    id: "ch1-tf-22",
    chapterId: 1,
    type: "tf",
    prompt:
      "Grouping computers by department or functional location is a recommended practice when administering IP addresses and subnetting.",
    answer: true,
    explanation:
      'Slide 13 lists "Group computers on the basis of department or functional location" under administering network IP addresses and subnetting.',
    slideRef: "Slide 13",
  },
  {
    id: "ch1-tf-23",
    chapterId: 1,
    type: "tf",
    prompt:
      "According to Chapter 1, educating network users is the best way to maintain the network.",
    answer: true,
    explanation:
      'Slide 13 explicitly states: "Educating the network users is the best way to maintain the network."',
    slideRef: "Slide 13",
  },
  {
    id: "ch1-tf-24",
    chapterId: 1,
    type: "tf",
    prompt:
      "A peer-to-peer (P2P) network remains adequate even when an organization exceeds 50 users.",
    answer: false,
    explanation:
      "Slide 14 states that in an environment with more than 10 users, a P2P network will not be adequate and a dedicated server (client/server) is needed.",
    slideRef: "Slide 14",
  },
  {
    id: "ch1-tf-25",
    chapterId: 1,
    type: "tf",
    prompt:
      "In a client/server architecture, the client requests data from the server and the server responds by retrieving the required information.",
    answer: true,
    explanation:
      "Slide 14 defines client/server as an architecture where the client requests data from the server and the server responds to retrieve the required information.",
    slideRef: "Slide 14",
  },
  {
    id: "ch1-tf-26",
    chapterId: 1,
    type: "tf",
    prompt:
      "A dedicated server in a client/server network provides shared resources such as software, peripherals, files, and storage devices.",
    answer: true,
    explanation:
      "Slide 15 lists Software, Peripherals, Files, and Storage devices as shared resources provided by a server.",
    slideRef: "Slide 15",
  },
  {
    id: "ch1-tf-27",
    chapterId: 1,
    type: "tf",
    prompt:
      "In a full backup scheme, only files that have changed since the previous backup are copied.",
    answer: false,
    explanation:
      "Slide 16 states that in a Full backup scheme, ALL files are backed up; copying only changed files is an Incremental backup.",
    slideRef: "Slide 16",
  },
  {
    id: "ch1-tf-28",
    chapterId: 1,
    type: "tf",
    prompt:
      "An incremental backup copies only the files that have changed since the last full or incremental backup.",
    answer: true,
    explanation:
      "Slide 16 defines incremental backup as copying only the files changed since the last full or incremental backup.",
    slideRef: "Slide 16",
  },
  {
    id: "ch1-tf-29",
    chapterId: 1,
    type: "tf",
    prompt:
      "Server-based networking decreases the maximum number of clients that can be supported compared to peer-to-peer networking.",
    answer: false,
    explanation:
      'Slide 16 lists "Maximizing number of clients in the network" as an advantage of server-based networking.',
    slideRef: "Slide 16",
  },
  {
    id: "ch1-tf-30",
    chapterId: 1,
    type: "tf",
    prompt:
      "Providing knowledge about virus threats and their solutions is part of educating network users.",
    answer: true,
    explanation:
      'Slide 13 lists "Providing knowledge about virus threats & its solution" under educating network users.',
    slideRef: "Slide 13",
  },

  // ==========================================
  // MULTIPLE CHOICE (40 Questions)
  // ==========================================
  {
    id: "ch1-mcq-01",
    chapterId: 1,
    type: "mcq",
    prompt:
      "What makes Network & System administration unusual as an engineering discipline?",
    options: [
      "It ignores hardware components entirely",
      "It addresses both computer technology and human users on an equal basis",
      "It focuses exclusively on writing software compilers",
      "It requires no formal policies or documentation",
    ],
    answerIndex: 1,
    explanation:
      "Slide 2 highlights that it addresses both the technology of computer systems and the users of the technology on an equal basis.",
    slideRef: "Slide 2",
  },
  {
    id: "ch1-mcq-02",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which set lists all four constituent objects of a network system according to Slide 3?",
    options: [
      "Routers, Switches, Cables, Firewalls",
      "Users, Hardware resources, Software resources, Network expertise/administrator",
      "Clients, Modems, Databases, Electricity",
      "Policies, Topologies, Backups, Protocols",
    ],
    answerIndex: 1,
    explanation:
      "Slide 3 identifies Users, Hardware resources, Software resources, and Network expertise/Network administrator as the objects constituting a system.",
    slideRef: "Slide 3",
  },
  {
    id: "ch1-mcq-03",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which four verbs summarize the core process of Network/System Administration in Slide 3?",
    options: [
      "Designing, selling, coding, retiring",
      "Installing, configuring, troubleshooting, maintaining",
      "Encrypting, compressing, routing, switching",
      "Hiring, training, auditing, budgeting",
    ],
    answerIndex: 1,
    explanation:
      "Slide 3 defines Network/System Administration as a process of installing, configuring, troubleshooting, and maintaining a network.",
    slideRef: "Slide 3",
  },
  {
    id: "ch1-mcq-04",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which types of information delivery does Network Administration monitor across a network?",
    options: [
      "Data only",
      "Voice and video only",
      "Data, voice, and video",
      "Print jobs only",
    ],
    answerIndex: 2,
    explanation:
      "Slide 4 specifies monitoring the delivery of information including data, voice, and video across a network.",
    slideRef: "Slide 4",
  },
  {
    id: "ch1-mcq-05",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Who is responsible for the security and availability of network services and physical network design?",
    options: [
      "The end user",
      "The Network/System Administrator",
      "The cable vendor",
      "The human resources manager",
    ],
    answerIndex: 1,
    explanation:
      "Slide 5 assigns responsibility for physical network design, operation, security, and availability of network services to the Network/System Administrator.",
    slideRef: "Slide 5",
  },
  {
    id: "ch1-mcq-06",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Why should a Network Administrator choose a network design carefully?",
    options: [
      "So that it prevents any future hardware upgrades",
      "So that it can accommodate future needs, upgrades, and expansions",
      "So that users cannot connect to remote networks",
      "To eliminate the need for IP addressing",
    ],
    answerIndex: 1,
    explanation:
      "Slide 6 states the administrator chooses a design so that it can accommodate future needs, upgrades, and expansions.",
    slideRef: "Slide 6",
  },
  {
    id: "ch1-mcq-07",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which of the following is an example of transmission media mentioned in Slide 6?",
    options: [
      "UTP cables (CAT-5 or CAT-5e) and thick/thin coaxial cable",
      "Active Directory and DCPROMO",
      "Incremental and full backup",
      "Allow and deny policies",
    ],
    answerIndex: 0,
    explanation:
      "Slide 6 gives UTP cables (CAT-5 or CAT-5e) and thick or thin coaxial cable as examples of transmission media.",
    slideRef: "Slide 6",
  },
  {
    id: "ch1-mcq-08",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which cabling standards are cited in Slide 6 for creating high-speed backbone cable layouts?",
    options: [
      "IEEE 802.3 or 802.11",
      "568-A or 568-B standard",
      "RFC 1918 or RFC 4193",
      "ISO 9001 or ISO 27001",
    ],
    answerIndex: 1,
    explanation:
      "Slide 6 explicitly mentions the 568-A or B standard for cable layout to create high-speed backbones.",
    slideRef: "Slide 6",
  },
  {
    id: "ch1-mcq-09",
    chapterId: 1,
    type: "mcq",
    prompt: "What is the FIRST task involved in making a network design?",
    options: [
      "Analyzing the requirements",
      "Choosing the method of requirement analysis",
      "Understanding the requirements",
      "Buying routers and switches",
    ],
    answerIndex: 2,
    explanation:
      "Slide 7 lists the tasks in order: Understanding the requirements -> Identifying rationale -> Choosing method -> Analyzing requirements.",
    slideRef: "Slide 7",
  },
  {
    id: "ch1-mcq-10",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which of the following is NOT listed among the five universal IT policies on Slide 7?",
    options: [
      "Network Connection Policy",
      "Wireless LAN Policy",
      "Network Security Policy",
      "Software Licensing Marketing Policy",
    ],
    answerIndex: 3,
    explanation:
      "The five listed policies are Network Connection Policy, Wireless LAN Policy, Network and Systems Monitoring Policy, Network Security Policy, and Network Access Policy.",
    slideRef: "Slide 7",
  },
  {
    id: "ch1-mcq-11",
    chapterId: 1,
    type: "mcq",
    prompt:
      "When should at least one network administrator be available for a network?",
    options: [
      "Only during initial installation",
      "At all times during normal working hours and for emergency calls",
      "Only on Mondays and Fridays",
      "Only when a server fails completely",
    ],
    answerIndex: 1,
    explanation:
      "Slide 7 states there should be at least one network administrator available at all times during normal working hours and emergency call.",
    slideRef: "Slide 7",
  },
  {
    id: "ch1-mcq-12",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which utility is specifically mentioned in Chapter 1 for configuring Active Directory users and computers?",
    options: ["IPCONFIG", "DCPROMO", "PING", "TRACERT"],
    answerIndex: 1,
    explanation:
      "Slide 8 specifically references configuring Active Directory users and computers using DCPROMO utilities.",
    slideRef: "Slide 8",
  },
  {
    id: "ch1-mcq-13",
    chapterId: 1,
    type: "mcq",
    prompt:
      'What does "administering the desktop computing environment" refer to on Slide 8?',
    options: [
      "Designing website graphics",
      "Managing remote desktop connectivity",
      "Replacing laptop batteries",
      "Formatting coaxial cables",
    ],
    answerIndex: 1,
    explanation:
      "Slide 8 parenthetically defines administering the desktop computing environment as managing remote desktop connectivity.",
    slideRef: "Slide 8",
  },
  {
    id: "ch1-mcq-14",
    chapterId: 1,
    type: "mcq",
    prompt:
      "What are the three broad categories of basic Network/System Administration tasks?",
    options: [
      "Cabling, Printing, and Gaming",
      "Managing network accounts, Managing network security, and Managing network performance",
      "Installing OS, Buying hardware, and Writing code",
      "Routing, Switching, and Subnetting",
    ],
    answerIndex: 1,
    explanation:
      "Slide 9 categorizes basic tasks into Managing network accounts, Managing network security, and Managing network performance.",
    slideRef: "Slide 9",
  },
  {
    id: "ch1-mcq-15",
    chapterId: 1,
    type: "mcq",
    prompt:
      'Which of the following is a subtask of "Managing network accounts"?',
    options: [
      "Verifying NIC hardware operation",
      "Creating, deleting, and renaming user and computer accounts",
      "Performing incremental server backups",
      "Installing UTP CAT-5e backbone cables",
    ],
    answerIndex: 1,
    explanation:
      "Slide 9 lists creating user/group/computer accounts, deleting/renaming user & computer accounts, and assigning allow/deny access rights under managing network accounts.",
    slideRef: "Slide 9",
  },
  {
    id: "ch1-mcq-16",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Allow and deny policies are applied during which administrative task?",
    options: [
      "Assigning access rights to users",
      "Designing cable layout",
      "Testing NIC speed",
      "Installing server OS",
    ],
    answerIndex: 0,
    explanation:
      'Slide 9 specifies "Assigning access rights to the users (allow & deny policies)" under managing network accounts.',
    slideRef: "Slide 9",
  },
  {
    id: "ch1-mcq-17",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which question is part of the administrator’s network security planning checklist?",
    options: [
      "What brand of monitor do users prefer?",
      "How likely is the occurrence of the threat or challenges?",
      "Which programming language built the OS?",
      "How many printers are in the lobby?",
    ],
    answerIndex: 1,
    explanation:
      "Slide 10’s four checklist questions ask: what to protect, from whom, how likely the threat is, and estimated financial loss.",
    slideRef: "Slide 10",
  },
  {
    id: "ch1-mcq-18",
    chapterId: 1,
    type: "mcq",
    prompt:
      "What are the two main types of network security described in Slides 10–11?",
    options: [
      "Active security and Passive security",
      "Physical security and Data security",
      "Static security and Dynamic security",
      "Internal security and Wireless security",
    ],
    answerIndex: 1,
    explanation:
      "Slides 10–11 divide network security into Physical security and Data security.",
    slideRef: "Slides 10–11",
  },
  {
    id: "ch1-mcq-19",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Securing cables and servers from physical damage falls under which security type?",
    options: [
      "Data security",
      "Physical security",
      "Account security",
      "Subnet security",
    ],
    answerIndex: 1,
    explanation:
      "Slide 11 defines physical security as securing hardware resources such as cables, servers, and others from physical damage.",
    slideRef: "Slide 11",
  },
  {
    id: "ch1-mcq-20",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Securing network data and software resources describes which type of security?",
    options: [
      "Physical security",
      "Data security",
      "Cable layout security",
      "Environmental security",
    ],
    answerIndex: 1,
    explanation:
      "Slide 11 states that Data security involves securing network data and software resources.",
    slideRef: "Slide 11",
  },
  {
    id: "ch1-mcq-21",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Verifying the proper working of network cards (NICs), connectivity devices, and computers is part of:",
    options: [
      "Managing network performance",
      "Managing network accounts",
      "Educating network users",
      "Incremental backup scheduling",
    ],
    answerIndex: 0,
    explanation:
      "Slide 11 defines Managing Network performance as verifying the proper working of network devices like network cards, connectivity devices, and computers.",
    slideRef: "Slide 11",
  },
  {
    id: "ch1-mcq-22",
    chapterId: 1,
    type: "mcq",
    prompt: "When should any modification made to the network be documented?",
    options: [
      "At the end of the semester",
      "Immediately",
      "Only after a security breach",
      "Once every quarter",
    ],
    answerIndex: 1,
    explanation:
      'Slide 12 states: "Any modification made to the network should be documented immediately."',
    slideRef: "Slide 12",
  },
  {
    id: "ch1-mcq-23",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which of the following is REQUIRED in network documentation according to Slide 12?",
    options: [
      "Users’ home street addresses",
      "The IP address and operating system of each computer",
      "Employees’ personal phone numbers",
      "The purchase price of office desks",
    ],
    answerIndex: 1,
    explanation:
      "Slide 12 requires type of computer, computer name, IP address, operating system, and network design/topology map.",
    slideRef: "Slide 12",
  },
  {
    id: "ch1-mcq-24",
    chapterId: 1,
    type: "mcq",
    prompt: "What does the network design or map in documentation detail?",
    options: [
      "The salary grades of administrators",
      "The location of network resources (topology concept)",
      "Only wireless passwords",
      "The history of Windows updates",
    ],
    answerIndex: 1,
    explanation:
      'Slide 12 specifies "The network design or map detailing the location of network resources-topology concept."',
    slideRef: "Slide 12",
  },
  {
    id: "ch1-mcq-25",
    chapterId: 1,
    type: "mcq",
    prompt:
      "How should computers be grouped when administering IP addresses and subnetting?",
    options: [
      "By monitor size",
      "On the basis of department or functional location",
      "Alphabetically by user first name",
      "By age of the keyboard",
    ],
    answerIndex: 1,
    explanation:
      "Slide 13 states to group computers on the basis of department or functional location.",
    slideRef: "Slide 13",
  },
  {
    id: "ch1-mcq-26",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which two methods are used to assign IP addresses and subnet masks to computers?",
    options: [
      "Full and Incremental",
      "Manually (static configuration) or dynamically (DHCP server)",
      "568-A or 568-B",
      "Physical or Logical",
    ],
    answerIndex: 1,
    explanation:
      "Slide 13 states IP addresses and subnet masks can be assigned manually using static configuration or dynamically using a DHCP server.",
    slideRef: "Slide 13",
  },
  {
    id: "ch1-mcq-27",
    chapterId: 1,
    type: "mcq",
    prompt:
      "According to Slide 13, what is considered the BEST way to maintain the network?",
    options: [
      "Disconnecting the Internet completely",
      "Educating (training) the network users",
      "Replacing all cables monthly",
      "Using peer-to-peer workgroups for 100 users",
    ],
    answerIndex: 1,
    explanation:
      'Slide 13 states: "Educating the network users is the best way to maintain the network."',
    slideRef: "Slide 13",
  },
  {
    id: "ch1-mcq-28",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which topic is specifically included under educating network users?",
    options: [
      "Configuring DCPROMO on domain controllers",
      "Providing knowledge about virus threats and their solutions",
      "Designing CAT-5e backbone layouts",
      "Installing Windows Server 2012",
    ],
    answerIndex: 1,
    explanation:
      "Slide 13 lists proper use of networking/resources and providing knowledge about virus threats & their solution under educating users.",
    slideRef: "Slide 13",
  },
  {
    id: "ch1-mcq-29",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which of the following is part of designing a logical and efficient network (Slide 13)?",
    options: [
      "Deciding what services are needed and developing ways to fix errors",
      "Eliminating all network documentation",
      "Avoiding security planning until after deployment",
      "Removing DHCP servers permanently",
    ],
    answerIndex: 0,
    explanation:
      "Slide 13 lists deciding needed services, planning/implementing adequate security, providing a comfortable environment, and developing ways to fix errors.",
    slideRef: "Slide 13",
  },
  {
    id: "ch1-mcq-30",
    chapterId: 1,
    type: "mcq",
    prompt:
      "At what user count does a peer-to-peer (P2P) network become inadequate, requiring a dedicated server?",
    options: [
      "More than 2 users",
      "More than 5 users",
      "More than 10 users",
      "More than 100 users",
    ],
    answerIndex: 2,
    explanation:
      'Slide 14 states: "In the environment with more than 10 users, a P2P network will not adequate."',
    slideRef: "Slide 14",
  },
  {
    id: "ch1-mcq-31",
    chapterId: 1,
    type: "mcq",
    prompt: 'What is a "server" in a client/server-based network?',
    options: [
      "A coaxial cable connecting two switches",
      "A dedicated computer with special software that provides resources and carries out tasks on behalf of users",
      "An end-user workstation with no network access",
      "A manual IP addressing spreadsheet",
    ],
    answerIndex: 1,
    explanation:
      "Slide 14 defines it as a dedicated computer that provides resources to network users and uses special software to carry out tasks on behalf of users.",
    slideRef: "Slide 14",
  },
  {
    id: "ch1-mcq-32",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which four shared resource categories are explicitly listed for a server on Slide 15?",
    options: [
      "Routers, Cables, Monitors, Desks",
      "Software, Peripherals, Files, and Storage devices",
      "Users, Groups, OUs, and Policies",
      "DNS, DHCP, WINS, and NAT",
    ],
    answerIndex: 1,
    explanation:
      "Slide 15 lists Software, Peripherals, Files, and Storage devices as shared resources provided by a server.",
    slideRef: "Slide 15",
  },
  {
    id: "ch1-mcq-33",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which of the following is an advantage of server-based networking (Slide 16)?",
    options: [
      "Eliminates the need for any backups",
      "Sharing centralized resources and managing network security",
      "Limits the network to fewer than 10 clients",
      "Removes the need for a network administrator",
    ],
    answerIndex: 1,
    explanation:
      "Slide 16 lists sharing centralized resources, managing network security, backup purposes, maximizing clients, and high storage capacity.",
    slideRef: "Slide 16",
  },
  {
    id: "ch1-mcq-34",
    chapterId: 1,
    type: "mcq",
    prompt: "How does a Full Backup scheme operate?",
    options: [
      "It only backs up system configuration files",
      "It backs up all files in the scheme",
      "It only copies files modified in the last 24 hours",
      "It deletes older files after copying new ones",
    ],
    answerIndex: 1,
    explanation:
      'Slide 16 states: "Full backup: all files are backed up in this scheme."',
    slideRef: "Slide 16",
  },
  {
    id: "ch1-mcq-35",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which backup scheme copies ONLY the files changed since the last full or incremental backup?",
    options: [
      "Full backup",
      "Incremental backup",
      "Mirror backup",
      "Static backup",
    ],
    answerIndex: 1,
    explanation:
      "Slide 16 defines Incremental backup as copying only the files changed since the last full or incremental backup.",
    slideRef: "Slide 16",
  },
  {
    id: "ch1-mcq-36",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which task belongs to general Network/System administration on Slide 8?",
    options: [
      "Verify/test network connectivity for error-free communication",
      "Manufacture Ethernet switches from raw silicon",
      "Write payroll checks for employees",
      "Replace enterprise servers with P2P hubs",
    ],
    answerIndex: 0,
    explanation:
      "Slide 8 includes verifying/testing network connectivity for error-free communication among general administration tasks.",
    slideRef: "Slide 8",
  },
  {
    id: "ch1-mcq-37",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Why is a dedicated computer/server introduced when a network grows beyond 10 users?",
    options: [
      "To reduce total data storage capacity",
      "To optimize or increase the service of the network to clients",
      "To force all users to configure static IPs manually",
      "To eliminate network print services",
    ],
    answerIndex: 1,
    explanation:
      "Slide 14 states there is a need for a dedicated computer/server which optimizes or increases the service of the network to clients.",
    slideRef: "Slide 14",
  },
  {
    id: "ch1-mcq-38",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Which of these is NOT one of the four security planning checklist items on Slide 10?",
    options: [
      "What should be protected?",
      "From whom should it be protected?",
      "What is the estimated financial loss due to the threat?",
      "Which brand of antivirus software costs the least?",
    ],
    answerIndex: 3,
    explanation:
      "The four checklist points on Slide 10 ask what should be protected, from whom, how likely the threat is, and the estimated financial loss.",
    slideRef: "Slide 10",
  },
  {
    id: "ch1-mcq-39",
    chapterId: 1,
    type: "mcq",
    prompt:
      "What is the final step in the four requirement-analysis tasks of network design listed on Slide 7?",
    options: [
      "Understanding the requirements",
      "Identifying the rationale or basis to perform analysis",
      "Choosing the method of requirement analysis",
      "Analyzing the requirements",
    ],
    answerIndex: 3,
    explanation: 'Slide 7 lists the 4th task as "Analyzing the requirements."',
    slideRef: "Slide 7",
  },
  {
    id: "ch1-mcq-40",
    chapterId: 1,
    type: "mcq",
    prompt:
      "Who assigns the official name of each computer recorded in network documentation?",
    options: [
      "The network administrator",
      "The ISP automatically",
      "The hardware manufacturer only",
      "Each end user randomly",
    ],
    answerIndex: 0,
    explanation:
      'Slide 12 specifies: "The name of computer (assigned by network administrator)."',
    slideRef: "Slide 12",
  },

  // ==========================================
  // FILL IN THE BLANK (10 Questions)
  // ==========================================
  {
    id: "ch1-fill-01",
    chapterId: 1,
    type: "fill",
    prompt:
      "Network & System administration addresses both the technology of computer systems and the _____ of the technology on an equal basis.",
    displayAnswer: "users",
    acceptedAnswers: ["users", "user"],
    hint: "Human people who interact with the computer systems",
    explanation:
      "Slide 2 emphasizes equal focus on computer technology and the users of that technology.",
    slideRef: "Slide 2",
  },
  {
    id: "ch1-fill-02",
    chapterId: 1,
    type: "fill",
    prompt:
      "For creating high-speed cable backbones, administrators follow the _____ or 568-B cabling standard.",
    displayAnswer: "568-A",
    acceptedAnswers: ["568-A", "568A", "T568A", "TIA/EIA-568-A"],
    hint: "The companion standard to 568-B",
    explanation:
      "Slide 6 cites the 568-A or 568-B standard for backbone cable layouts.",
    slideRef: "Slide 6",
  },
  {
    id: "ch1-fill-03",
    chapterId: 1,
    type: "fill",
    prompt:
      "Chapter 1 mentions configuring Active Directory users and computers using the _____ utility.",
    displayAnswer: "DCPROMO",
    acceptedAnswers: ["DCPROMO", "dcpromo.exe"],
    hint: "Legacy Domain Controller promotion tool (7 letters)",
    explanation:
      'Slide 8 states: "Configuring active directory users and computers using DCPROMO utilities."',
    slideRef: "Slide 8",
  },
  {
    id: "ch1-fill-04",
    chapterId: 1,
    type: "fill",
    prompt:
      "The two types of network security are Physical security and _____ security.",
    displayAnswer: "Data",
    acceptedAnswers: ["Data", "data security"],
    hint: "Covers network information and software resources",
    explanation:
      "Slides 10–11 divide network security into Physical security and Data security.",
    slideRef: "Slides 10–11",
  },
  {
    id: "ch1-fill-05",
    chapterId: 1,
    type: "fill",
    prompt: "Any modification made to the network should be documented _____.",
    displayAnswer: "immediately",
    acceptedAnswers: ["immediately", "right away", "promptly"],
    hint: "Without delay",
    explanation:
      "Slide 12 states that any modification made to the network should be documented immediately.",
    slideRef: "Slide 12",
  },
  {
    id: "ch1-fill-06",
    chapterId: 1,
    type: "fill",
    prompt:
      "IP addresses and subnet masks can be assigned manually using static configuration or dynamically using a _____ server.",
    displayAnswer: "DHCP",
    acceptedAnswers: ["DHCP", "Dynamic Host Configuration Protocol"],
    hint: "4-letter protocol for automatic IP assignment",
    explanation:
      "Slide 13 explains static manual assignment vs. dynamic assignment via a DHCP server.",
    slideRef: "Slide 13",
  },
  {
    id: "ch1-fill-07",
    chapterId: 1,
    type: "fill",
    prompt:
      "According to Slide 13, _____ the network users is the best way to maintain the network.",
    displayAnswer: "educating",
    acceptedAnswers: ["educating", "training", "educating (training)"],
    hint: "Teaching users proper usage and virus awareness",
    explanation:
      'Slide 13 states: "Educating the network users is the best way to maintain the network."',
    slideRef: "Slide 13",
  },
  {
    id: "ch1-fill-08",
    chapterId: 1,
    type: "fill",
    prompt:
      "In an environment with more than _____ users, a peer-to-peer (P2P) network will not be adequate.",
    displayAnswer: "10",
    acceptedAnswers: ["10", "ten"],
    hint: "A two-digit threshold number",
    explanation:
      "Slide 14 specifies that with more than 10 users, a P2P network is inadequate and client/server is needed.",
    slideRef: "Slide 14",
  },
  {
    id: "ch1-fill-09",
    chapterId: 1,
    type: "fill",
    prompt: "In a _____ backup scheme, all files are backed up every time.",
    displayAnswer: "Full",
    acceptedAnswers: ["Full", "full backup"],
    hint: "Opposite of incremental in Slide 16",
    explanation:
      'Slide 16 states: "Full backup: all files are backed up in this scheme."',
    slideRef: "Slide 16",
  },
  {
    id: "ch1-fill-10",
    chapterId: 1,
    type: "fill",
    prompt:
      "An _____ backup copies only the files that changed since the last full or incremental backup.",
    displayAnswer: "incremental",
    acceptedAnswers: ["incremental", "incremental backup"],
    hint: "Only copies changed files since the last backup",
    explanation:
      "Slide 16 defines incremental backup as copying only files changed since the last full or incremental backup.",
    slideRef: "Slide 16",
  },
];
