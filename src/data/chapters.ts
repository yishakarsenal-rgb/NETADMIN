import type { ChapterData } from '../types';

export const CHAPTERS: ChapterData[] = [
  {
    id: 1,
    shortTitle: 'Chapter 1',
    title: 'Introduction to System & Network Administration',
    subtitle: 'Core Concepts, Network Design, Admin Tasks, Security & Server-Based Networking',
    slideCount: 16,
    estimatedMinutes: 15,
    accentColor: 'indigo',
    overview:
      'Chapter 1 introduces the engineering discipline of System and Network Administration—balancing technology and human users equally. It covers foundational terminology, network design decisions and policies, the three core categories of administrative tasks, documentation and IP management, and why server-based (client/server) networks replace peer-to-peer networks as organizations grow.',
    objectives: [
      'Define System, Network/System Administration, and the role of the Network/System Administrator.',
      'Explain network design parameters, requirement analysis tasks, and mandatory IT policies.',
      'Categorize basic administrative tasks into Account Management, Security Management, and Performance Management.',
      'Identify the five required elements of network documentation and approaches to IP addressing and user training.',
      'Contrast peer-to-peer networks with client/server networking, including Full vs. Incremental backup strategies.',
    ],
    quickFacts: [
      { label: 'Core Admin Categories', value: '3', detail: 'Accounts, Security, Performance' },
      { label: 'P2P User Threshold', value: '> 10 users', detail: 'Switch to Server-Based (Client/Server)' },
      { label: 'Security Types', value: '2', detail: 'Physical Security & Data Security' },
      { label: 'Backup Schemes', value: '2', detail: 'Full Backup & Incremental Backup' },
    ],
    sections: [
      {
        id: 'ch1-sec1',
        title: '1. Core Definitions & Terminologies',
        slideRef: 'Slides 2–5',
        summary:
          'System & Network Administration is an unusual engineering discipline because it addresses both computer technology and human users on an equal basis—building networks, getting them running, and keeping them running despite user actions that can cause failures.',
        subgroups: [
          {
            heading: 'System',
            bullets: [
              'A combination/integration of subsystems (independent objects) having specific performances to attain the same goal.',
              'Four constituent objects of a network system: Users, Hardware resources, Software resources, and Network expertise (Network Administrator).',
            ],
          },
          {
            heading: 'Network / System Administration',
            bullets: [
              'A system/procedure implemented by a person or group under the supervision of a knowledgeable Network Administrator.',
              'The process of installing, configuring, troubleshooting, and maintaining a network.',
              'Involves implementing and managing systems that send/receive information (data, voice, and video), monitoring delivery, and protecting against internal and external threats.',
              'Covers responsibility for wired and wireless LANs connecting the organization to remote networks and the Internet.',
            ],
          },
          {
            heading: 'Network / System Administrator',
            bullets: [
              'The professional responsible for physical network design, operation, and overall management of the system and network.',
              'Ensures the security and availability of managed network services and works so users can produce work.',
              'Often manages both network hardware (including cables) and connected computers.',
            ],
          },
        ],
        callouts: [
          {
            variant: 'exam-tip',
            title: 'High-Yield Distinction',
            body: 'System & Network Administration addresses both the technology of computer systems and the users of that technology on an equal basis. Physical network design is explicitly highlighted as a key responsibility of the administrator.',
          },
        ],
      },
      {
        id: 'ch1-sec2',
        title: '2. Network Design, Requirement Analysis & IT Policies',
        slideRef: 'Slides 6–7',
        summary:
          'Designing a network means evaluating parameters to reach an optimal architecture for current conditions while accommodating future needs, upgrades, and expansions.',
        subgroups: [
          {
            heading: 'Architectural Design Decisions',
            bullets: [
              'LAN and WAN technologies to be used.',
              'Transmission media: e.g., UTP cables (CAT-5 or CAT-5e), thick or thin coaxial cable, etc.',
              'Cable layout to create high-speed backbones (TIA/EIA 568-A or 568-B standard).',
              'Hardware equipment selection (routers, switches, servers, NICs).',
            ],
          },
          {
            heading: 'Four Tasks in Making a Network Design',
            bullets: [
              '1. Understanding the requirements.',
              '2. Identifying the rationale or basis to perform analysis.',
              '3. Choosing the method of requirement analysis.',
              '4. Analyzing the requirements.',
            ],
          },
          {
            heading: 'Universal IT Policies Administrators Must Adhere To',
            bullets: [
              'Network Connection Policy',
              'Wireless LAN Policy',
              'Network and Systems Monitoring Policy',
              'Network Security Policy',
              'Network Access Policy',
            ],
          },
        ],
        callouts: [
          {
            variant: 'warning',
            title: 'Availability Rule',
            body: 'For each network, there should be at least one network administrator available at all times during normal working hours and for emergency calls.',
          },
        ],
      },
      {
        id: 'ch1-sec3',
        title: '3. General Administrative Tasks & Three Core Categories',
        slideRef: 'Slides 8–11',
        summary:
          'Administration goes far beyond installing an OS—it means planning and running an efficient community of computers so real users can accomplish their work.',
        subgroups: [
          {
            heading: 'General Operational Tasks',
            bullets: [
              'Installing server OS software (e.g., Windows Server 2005/2008/2012).',
              'Configuring Active Directory users and computers using DCPROMO utilities (AD manages network accounts and registered users/computers).',
              'Securing network resources and administering network print services.',
              'Administering the desktop computing environment (remote desktop connectivity).',
              'Installing/configuring network devices (routers, switches, servers), performing IP addressing & subnetting, and verifying error-free connectivity.',
            ],
          },
          {
            heading: 'Category 1: Managing Network Accounts',
            bullets: [
              'Creating user accounts, group accounts, and computer accounts.',
              'Deleting user and computer accounts.',
              'Renaming user and computer accounts.',
              'Assigning access rights to users (allow & deny policies).',
            ],
          },
          {
            heading: 'Category 2: Managing Network Security',
            bullets: [
              'Securing data stored on the server from external or unauthorized parties, and retrieving data after data loss.',
              'Security Planning Checklist (4 questions): (1) What should be protected? (2) From whom should it be protected? (3) How likely is the occurrence of the threat/challenge? (4) What is the estimated financial loss due to the threat/challenge?',
              'Two types of network security: Physical security (protecting cables, servers, hardware from physical damage) and Data security (protecting network data and software resources).',
            ],
          },
          {
            heading: 'Category 3: Managing Network Performance',
            bullets: [
              'Verifying the proper working of network devices such as network interface cards (NICs), connectivity devices, and computers.',
            ],
          },
        ],
        callouts: [
          {
            variant: 'command',
            title: 'Classic Promotion Utility Mentioned in Ch 1',
            body: 'DCPROMO is cited in Chapter 1 as the utility used when configuring Active Directory users and computers on legacy Windows Server versions.',
          },
        ],
      },
      {
        id: 'ch1-sec4',
        title: '4. Key Roles: Documentation, IP Addressing & User Training',
        slideRef: 'Slides 12–13',
        summary:
          'Consistent documentation, structured IP planning, user education, and logical design keep a network maintainable over time.',
        tables: [
          {
            title: 'Five Mandatory Elements of Network Documentation (Slide 12)',
            headers: ['#', 'Required Documentation Field', 'Purpose'],
            rows: [
              ['1', 'Type of computer being used', 'Tracks hardware inventory and capabilities'],
              ['2', 'Name of computer', 'Assigned by the network administrator for identification'],
              ['3', 'IP address of computers', 'Maps logical network addressing per host'],
              ['4', 'Operating system on each computer', 'Supports patching, software & compatibility tracking'],
              ['5', 'Network design / topology map', 'Details physical and logical location of network resources'],
            ],
          },
        ],
        subgroups: [
          {
            heading: 'IP Addressing & Subnetting',
            bullets: [
              'Group computers by department or functional location.',
              'Assign IP addresses and subnet masks either manually (static configuration) or dynamically using a DHCP server.',
            ],
          },
          {
            heading: 'Educating (Training) Network Users',
            bullets: [
              'Educating users is described as the best way to maintain the network.',
              'Covers proper use of networking/resources and awareness of virus threats and their solutions.',
            ],
          },
          {
            heading: 'Designing a Logical & Efficient Network',
            bullets: [
              'Deciding what services are needed, planning/implementing adequate security, providing a comfortable environment for users, and developing procedures to fix errors and problems.',
            ],
          },
        ],
        callouts: [
          {
            variant: 'exam-tip',
            title: 'Immediate Update Rule',
            body: 'Any modification made to the network should be documented immediately.',
          },
        ],
      },
      {
        id: 'ch1-sec5',
        title: '5. Server-Based (Client/Server) Networking & Backups',
        slideRef: 'Slides 14–16',
        summary:
          'When a network grows beyond 10 users, a peer-to-peer (P2P) setup becomes inadequate and a dedicated server-based (client/server) architecture is required.',
        subgroups: [
          {
            heading: 'Client/Server Architecture',
            bullets: [
              'In environments with more than 10 users, a P2P network is not adequate.',
              'Client/server architecture: the client requests data/services from a dedicated server, and the server responds with the requested information or executes tasks using specialized software.',
              'Provides shared resources across four areas: Software, Peripherals, Files, and Storage devices.',
            ],
          },
          {
            heading: 'Advantages of Server-Based Networking',
            bullets: [
              'Sharing centralized resources and maximizing the number of clients in the network.',
              'Centralized management of network security.',
              'High capacity to store data.',
              'Centralized backup capabilities using Full and Incremental backup schemes.',
            ],
          },
        ],
        tables: [
          {
            title: 'Backup Schemes Comparison (Slide 16)',
            headers: ['Backup Type', 'How It Works'],
            rows: [
              ['Full Backup', 'All files are backed up every time the backup runs.'],
              [
                'Incremental Backup',
                'Only the files changed since the last full OR incremental backup are copied.',
              ],
            ],
          },
        ],
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'Chapter 2',
    title: 'Deploying and Managing Windows Server 2022',
    subtitle: 'Editions, Roles, Installation, Server Core, Upgrades, Migrations & Management Tools',
    slideCount: 56,
    estimatedMinutes: 30,
    accentColor: 'emerald',
    overview:
      'Chapter 2 provides an end-to-end operational guide to Windows Server 2022: selecting the right edition, understanding Directory/Infrastructure/Application roles, performing clean installations, working with Server Core and Minimal Server Interface, using Features on Demand, executing upgrades vs. migrations, and administering servers locally and remotely using Server Manager, RSAT, Services, and Managed Service Accounts.',
    objectives: [
      'Compare Windows Server editions (Datacenter, Standard, Essentials, Foundation) by hardware limits, VM rights, and role restrictions.',
      'Classify server roles into Directory Services, Infrastructure Services, and Application Services.',
      'Explain Server Core, Minimal Server Interface, sconfig.cmd, and Features on Demand (WinSxS).',
      'List minimum requirements, maximum hardware limits, clean installation steps, upgrade paths, and role migration workflows.',
      'Manage servers and background services using Server Manager, RSAT tools, Startup Types, Recovery options, and MSAs/Virtual Accounts.',
    ],
    quickFacts: [
      { label: 'Minimum Hardware', value: '1.4 GHz / 512 MB / 32 GB', detail: '64-bit CPU, Super VGA 800×600' },
      { label: 'Max Hardware (2022)', value: '640 CPUs / 4 TB / 63 Nodes', detail: 'vs. 2008 R2: 256 / 2 TB / 16' },
      { label: 'Default Install Option', value: 'Server Core', detail: 'Managed locally via sconfig.cmd or PowerShell' },
      { label: 'Preferred Replacement', value: 'Migration', detail: 'No upgrade path restrictions apply' },
    ],
    sections: [
      {
        id: 'ch2-sec1',
        title: '1. Windows Server Editions & Selection Factors',
        slideRef: 'Slides 3–7',
        summary:
          'Selecting the right server edition saves cost by matching features, virtualization rights, and hardware limits to organizational needs.',
        bullets: [
          'Three factors determining edition choice: (1) Roles the server will perform, (2) Virtualization strategy, and (3) Licensing strategy.',
          'Note from slide deck: Slides reference both "Windows Server 2022 / 2022 R2" and legacy "Windows Server 2012 R2" edition diagrams (including Hyper-V Server, Storage Server Workgroup/Standard, and MultiPoint Server Standard/Premium).',
        ],
        tables: [
          {
            title: 'Core Editions Comparison (Slides 4–7)',
            headers: ['Edition', 'CPU / RAM Limits', 'VM & User Limits', 'Key Capabilities & Restrictions'],
            rows: [
              [
                'Datacenter',
                '64 sockets, 640 cores, 4 TB RAM',
                'Unlimited VM licenses',
                'All roles & features; large/powerful servers; fault tolerance with hot-add CPU (dynamically adding CPUs to a running system).',
              ],
              [
                'Standard',
                '64 sockets, 4 TB RAM',
                '2 virtual machine licenses',
                'Full set of Windows Server features; identical max RAM/sockets to Datacenter but capped at 2 VMs.',
              ],
              [
                'Essentials',
                '2 processor cores, 64 GB RAM',
                '25 users, 50 devices',
                'Next edition of Small Business Server; available as domain server role or VM wizard; Office 365 integration; CANNOT run Hyper-V, Failover Clustering, Server Core, or RDS.',
              ],
              [
                'Foundation',
                '1 processor core, 32 GB RAM',
                '15 users, 0 VM rights',
                'Small business entry edition; CANNOT join a domain; limited roles (File/print services & application support); no virtualization rights.',
              ],
            ],
          },
        ],
        callouts: [
          {
            variant: 'warning',
            title: 'Essentials vs. Foundation Traps',
            body: 'Foundation allows 15 users, 1 core, 32 GB RAM, cannot join a domain, and has NO virtualization rights. Essentials allows 25 users / 50 devices, 2 cores, 64 GB RAM, and cannot function as Hyper-V, Failover Clustering, Server Core, or Remote Desktop Services.',
          },
        ],
      },
      {
        id: 'ch2-sec2',
        title: '2. Server Core, Minimal Server Interface & Features on Demand',
        slideRef: 'Slides 8, 30–36',
        summary:
          'Windows Server offers flexible interface footprints—from command-line Server Core (default) to Minimal Server Interface to full GUI—plus permanent payload removal via Features on Demand.',
        subgroups: [
          {
            heading: 'Server Core',
            bullets: [
              'Stripped-down installation option and the DEFAULT installation option when installing Windows Server.',
              'Managed locally via Windows PowerShell, command prompt, or sconfig.cmd (from Slide 8 diagram), or remotely via Server Manager.',
              'Four key advantages: (1) Hardware resource conservation, (2) Reduced disk space, (3) Reduced patch frequency, (4) Reduced attack surface.',
              'Can be converted to full graphical shell via PowerShell commands.',
            ],
          },
          {
            heading: 'Minimal Server Interface',
            bullets: [
              'Middle ground between Server Core and a full GUI installation; removes hardware-intensive GUI elements (like Desktop Experience / Server Graphical Shell).',
              'Configured by adjusting User Interfaces and Infrastructure (which contains Graphical Management Tools and Infrastructure, Desktop Experience, and Server Graphical Shell) in the Remove Roles and Features Wizard.',
              'Leaves four essential tools: Server Manager, MMC applications, Device Manager, and Windows PowerShell.',
            ],
          },
          {
            heading: 'Features on Demand (WinSxS)',
            bullets: [
              'Optimizes disk utilization by permanently removing source files for unused features stored in the WinSxS directory.',
              'If an administrator later enables the removed feature, Windows downloads the files from Windows Update or a specified installation image.',
            ],
          },
        ],
        callouts: [
          {
            variant: 'command',
            title: 'Essential PowerShell & CLI Commands',
            body: 'Uninstall-WindowsFeature Server-Gui-Shell -Remove  (disables Server Graphical Shell and deletes its source files from WinSxS) | Install-WindowsFeature / Remove-WindowsFeature (manage roles/features on Server Core) | sconfig.cmd (local Server Core configuration tool).',
          },
        ],
      },
      {
        id: 'ch2-sec3',
        title: '3. Server Roles & Role Categories',
        slideRef: 'Slides 9–14',
        summary:
          'Roles consist of role service components that deliver primary server functions. Deploying a role automatically configures firewall rules and installs required role dependencies (e.g., installing WSUS automatically installs required Web Server IIS components).',
        tables: [
          {
            title: 'The Three Categories of Server Roles (Slides 11–14)',
            headers: ['Category', 'Purpose', 'Included Roles'],
            rows: [
              [
                'Directory Services',
                'Store, organize, and supply information about network resources & identities',
                'Active Directory Certificate Services (AD CS), Active Directory Domain Services (AD DS), Active Directory Federation Services (AD FS), Active Directory Lightweight Directory Services (AD LDS), Active Directory Rights Management Services (AD RMS)',
              ],
              [
                'Infrastructure Services',
                'Provide core networking and support services for network clients',
                'DHCP Server, DNS Server, Hyper-V, Network Policy and Access Services (NPAS), Health Registration Authority (HRA), Remote Access, Volume Activation Services, Windows Deployment Services (WDS), Windows Server Update Services (WSUS)',
              ],
              [
                'Application Services',
                'Provide communication services, operating environments, or APIs for applications',
                'Application Server, Fax Server, File and Storage Services (incl. DFS), Print and Document Services, Remote Desktop Services (RDS), Web Server (IIS)',
              ],
            ],
          },
        ],
        subgroups: [
          {
            heading: 'Key Individual Roles Highlighted in Slide 9',
            bullets: [
              'AD CS: Deploy certification authorities and related certificate services.',
              'AD DS: Centralized store of network objects (users, computers) used for authentication and authorization.',
              'AD FS: Provides web single sign-on (SSO) and identity federation.',
              'DHCP Server: Provisions client computers with temporary IP addresses.',
              'DNS Server: Provides name resolution for TCP/IP networks.',
              'File and Storage Services: Manages shared folders, Distributed File System (DFS), and network storage.',
              'WSUS: Deploys Microsoft product updates to network computers (auto-installs IIS dependencies).',
            ],
          },
        ],
      },
      {
        id: 'ch2-sec4',
        title: '4. Clean Installation, Hardware Limits & Partitioning',
        slideRef: 'Slides 15–28',
        summary:
          'A clean installation is required for bare-metal hardware or when reformatting an existing disk, creating the most stable environment.',
        tables: [
          {
            title: 'Minimum Requirements & Maximum Hardware Configurations (Slides 16–17)',
            headers: ['Specification', 'Minimum (All Editions)', 'Max: Windows Server 2022', 'Max: Windows Server 2008 R2'],
            rows: [
              ['Processor / Logical CPUs', '1.4 GHz 64-bit', '640 logical processors', '256 logical processors'],
              ['RAM', '512 MB', '4 TB', '2 TB'],
              ['Disk Space / Cluster Nodes', '32 GB', '63 failover cluster nodes', '16 failover cluster nodes'],
              ['Media / Display', 'DVD or USB flash drive; Super VGA (800×600)+', '—', '—'],
            ],
          },
        ],
        subgroups: [
          {
            heading: '8-Step Clean Installation Flow (Slide 19)',
            bullets: [
              '1. Connect and power on all devices.  2. Boot from the Windows Server installation DVD/media.',
              '3. Select Language, Time & Currency format, and Keyboard layout.  4. Click Install Now.',
              '5. Select the edition of Windows Server 2022.  6. Select Custom: Install Windows only (advanced).',
              '7. Select the partition on which to install.  8. Set the Administrator password once installation completes.',
            ],
          },
          {
            heading: 'Third-Party Drivers & Partition Options (Slides 26–27)',
            bullets: [
              'If drives connect to a third-party storage controller rather than the motherboard controller, the "Where do you want to install Windows?" screen will not list drives until you load a third-party driver.',
              'Clicking "Drive options (advanced)" exposes four partition buttons: Delete, Extend, Format, and New.',
            ],
          },
        ],
      },
      {
        id: 'ch2-sec5',
        title: '5. Upgrading vs. Migrating Server Roles',
        slideRef: 'Slides 37–47',
        summary:
          'In-place upgrades have strict path limits and carry higher risk, whereas Migration is the preferred method for moving workloads to a clean Windows Server 2022 installation.',
        subgroups: [
          {
            heading: 'In-Place Upgrade Rules & Preparation',
            bullets: [
              'Setup creates a new Windows folder and migrates applications, files, and settings from the old OS.',
              'Limited upgrade path (Slide 39): Only 64-bit Windows Server 2008 or Windows Server 2008 R2 can upgrade to a comparable edition; all other versions/editions require a Clean Installation.',
              '7 Pre-upgrade preparation checks: Hardware compatibility, Disk space, Signed software, Application compatibility, Computer functionality, Full backup, and Purchasing Windows Server 2022.',
              'Launched from within the running OS DVD; select "Upgrade: Install Windows and keep files, settings, and applications." Setup generates a Compatibility Report (saved to Desktop).',
            ],
          },
          {
            heading: 'Server Migration (Preferred Method)',
            bullets: [
              'Copies vital info/roles from an existing server to a clean Windows Server 2022 installation.',
              'Upgrade restrictions do NOT apply—you can migrate across versions, platforms, editions, physical/virtual instances, and installation options.',
              'Roles or role services are migrated individually (unlike workstation migration).',
            ],
          },
          {
            heading: '4-Step Server Migration Workflow & 7 Guide Elements',
            bullets: [
              'Steps: (1) Install Windows Server Migration Tools on the destination server -> (2) Create a distribution folder for the source server architecture -> (3) Copy distribution folder to source server & register tools -> (4) Follow Migration Guides to transfer roles, shares, settings, and data.',
              '7 Migration Guide Elements: Compatibility notes, Guide contents, Migration overview, Migration requirements, Pre-migration tasks, Migration procedures, Post-migration procedures.',
            ],
          },
        ],
      },
      {
        id: 'ch2-sec6',
        title: '6. Management Tools, Services & Service Accounts',
        slideRef: 'Slides 48–56',
        summary:
          'Server Manager and RSAT enable unified local and remote administration, while the Services console controls background service startup, failure recovery, and automated password rotation.',
        subgroups: [
          {
            heading: 'Server Manager & RSAT',
            bullets: [
              'Server Manager is the primary GUI console to manage local servers, remote servers, and server groups (performing tasks across multiple servers sharing a role/group).',
              'Tasks in Server Manager: Add roles & features, launch PowerShell sessions, view events, perform server configuration.',
              'Remote Server Administration Tools (RSAT) installs management consoles remotely so admins do not need to sign in directly to each server.',
            ],
          },
          {
            heading: 'Key Administrative Consoles (Slides 52–53)',
            bullets: [
              'Active Directory Administrative Center (ADAC): Raise domain/forest functional levels, manage users/groups, enable AD Recycle Bin, manage Dynamic Access Control.',
              'Active Directory Users and Computers (ADUC): Create/manage users, computers, groups, and OUs.',
              'DNS Console: Manage DNS Server role, forward/reverse lookup zones, and DNS records.',
              'Event Viewer: Inspect Windows event logs. | GPMC: Edit GPOs and manage their application in AD DS.',
              'IIS Manager: Manage websites. | Performance Monitor: View/record performance counters over time.',
              'Resource Monitor: Real-time CPU, memory, disk, and network utilization. | Task Scheduler: Manage scheduled task execution.',
            ],
          },
          {
            heading: 'Services: Startup Types, Recovery & Accounts',
            bullets: [
              '4 Startup Types: Automatic (starts at boot), Automatic (Delayed Start) (starts after boot completes), Manual (started by program or admin), Disabled (cannot be started).',
              '4 Recovery Tab Options (configurable separately for 1st, 2nd, and subsequent failures + failure clock reset): Take no action, Restart the Service, Run a Program, Restart the Computer.',
              'Managed Service Accounts (MSAs): Domain-based accounts whose passwords are automatically rotated on a schedule without admin intervention.',
              'Virtual Accounts: Local (non-domain) service-specific accounts whose passwords are also automatically managed/rotated by Windows Server 2022.',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'Chapter 3',
    title: 'Introduction to Active Directory Domain Services (AD DS)',
    subtitle: 'Logical & Physical Components, OUs, Forests, Schema, Domain Controllers, GC & Sites',
    slideCount: 21,
    estimatedMinutes: 20,
    accentColor: 'amber',
    overview:
      'Chapter 3 dives into the architecture of Active Directory Domain Services (AD DS)—the central identity and policy directory in Windows Server networks. It explains all 8 logical components and 4 physical components, compares OUs vs. containers, details forest root roles and boundaries, examines Ntds.dit and SYSVOL on domain controllers, and traces Kerberos TGT sign-in and site-aware DNS SRV lookup.',
    objectives: [
      'Distinguish the 8 logical components and 4 physical components of AD DS.',
      'Compare Organizational Units (OUs) and Containers, and identify default visible vs. hidden AD DS objects.',
      'Identify the four unique objects in the Forest Root Domain and explain Security vs. Replication boundaries.',
      'Describe the AD DS Schema, Ntds.dit database (Jet engine), SYSVOL folder, Kerberos KDC/TGT sign-in flow, and Global Catalog.',
      'Explain how AD DS Sites and DNS SRV records optimize DC selection across WAN links.',
    ],
    quickFacts: [
      { label: 'Logical Components', value: '8', detail: 'Partitions, Schema, Domains, Trees, Forests, Sites, OUs, Containers' },
      { label: 'Physical Components', value: '4', detail: 'DCs, Data Stores, Global Catalogs, RODCs' },
      { label: 'AD DS Database File', value: 'Ntds.dit', detail: 'Microsoft Jet DB in C:\\Windows\\NTDS' },
      { label: 'Forest Root Exclusives', value: '4', detail: 'Schema Master, Domain Naming Master, Enterprise & Schema Admins' },
    ],
    sections: [
      {
        id: 'ch3-sec1',
        title: '1. Overview, Logical Components & Physical Components',
        slideRef: 'Slides 3–7',
        summary:
          'AD DS stores user identities, computers, groups, services, and resources, authenticates accounts at sign-in, and powers centralized configuration via Group Policy.',
        bullets: [
          'Additional AD DS capabilities: Installing/configuring/updating apps, managing security infrastructure, enabling Remote Access & DirectAccess, and issuing/managing digital certificates.',
          'Group Policy is one of the most heavily used AD DS features for centralized policy management.',
        ],
        tables: [
          {
            title: 'The 8 Logical Components vs. 4 Physical Components (Slides 5–7 Tables)',
            headers: ['Type', 'Component', 'Description'],
            rows: [
              ['Logical', 'Partition (Naming Context)', 'Distinct logical section of the single Ntds.dit database file for viewing, managing, and replication.'],
              ['Logical', 'Schema', 'Set of definitions of object classes/types and attributes used to create objects in AD DS.'],
              ['Logical', 'Domain', 'Logical administrative container for users, computers, groups, and other objects.'],
              ['Logical', 'Domain Tree', 'Collection of one or more domains sharing a common root domain and contiguous DNS namespace.'],
              ['Logical', 'Forest', 'Collection of one or more domain trees sharing a common directory schema, configuration, and global catalog.'],
              ['Logical', 'Site', 'Collection of users, groups, and computers defined by physical location/subnets to plan replication & logon traffic.'],
              ['Logical', 'Organizational Unit (OU)', 'Container object providing a framework for delegating administrative rights and linking GPOs.'],
              ['Logical', 'Container', 'Organizational object for system/default items; CANNOT have GPOs linked directly to it.'],
              ['Physical', 'Domain Controller (DC)', 'Server holding a copy of the AD DS database; processes changes and replicates to other DCs.'],
              ['Physical', 'Data Store', 'Uses Microsoft Jet database technology; stores Ntds.dit and log files in C:\\Windows\\NTDS by default.'],
              ['Physical', 'Global Catalog (GC) Server', 'DC hosting a partial, read-only, searchable copy of all objects across the entire forest.'],
              ['Physical', 'Read-Only DC (RODC)', 'Special read-only AD DS installation used in branch offices with lower physical security and IT support.'],
            ],
          },
        ],
      },
      {
        id: 'ch3-sec2',
        title: '2. Domains, Objects, OUs & Default Containers',
        slideRef: 'Slides 8–11',
        summary:
          'Domains organize user accounts, computer accounts, and groups, while OUs provide the management flexibility that standard containers lack.',
        subgroups: [
          {
            heading: 'Core Domain Objects (Slide 8)',
            bullets: [
              'User accounts: Store credentials needed to authenticate at sign-in and build the user’s access token.',
              'Computer accounts: Every domain-joined machine has an account in AD DS used similarly to user accounts.',
              'Groups: Organize users or computers to simplify managing permissions and Group Policy.',
            ],
          },
          {
            heading: 'OUs vs. Containers (Slide 9)',
            bullets: [
              'Containers have limited management capabilities—you CANNOT link a GPO directly to a container. Used for system objects and default placement of new objects.',
              'OUs allow linking GPOs directly, assigning an OU manager (delegating administrative control), and associating a COM+ partition.',
              'Two primary reasons to create OUs: (1) Group objects to apply GPOs to the whole group, and (2) Delegate administrative control of objects inside the OU.',
            ],
          },
          {
            heading: 'Visible vs. Hidden Default Containers (Slides 10–11)',
            bullets: [
              'Visible by default (7 items): Domain (top level), Built-in container (default groups), Computers container (default for new computer accounts), Domain Controllers OU (the ONLY OU present in a fresh AD DS install), Foreign Security Principals container (trusted objects outside the forest), Managed Service Accounts container, Users container (new users/groups + Administrator & Guest accounts).',
              'Hidden by default (visible via View -> Advanced Features — 5 items): Lost And Found (orphaned objects), Program Data (AD data for apps like AD FS), System (built-in system settings), NTDS Quotas (directory service quota data), TPM Devices (introduced in Server 2012; stores Trusted Platform Module recovery info).',
            ],
          },
        ],
        callouts: [
          {
            variant: 'exam-tip',
            title: 'Classic Exam Question',
            body: 'The "Domain Controllers" OU is the ONLY Organizational Unit present by default in a new AD DS installation—Users and Computers are standard containers, NOT OUs (so GPOs cannot be linked directly to the Users or Computers containers!).',
          },
        ],
      },
      {
        id: 'ch3-sec3',
        title: '3. Forests, Trees, Root Exclusives & Schema',
        slideRef: 'Slides 12–17',
        summary:
          'A forest is the top-level security and replication boundary in AD DS, anchored by the forest root domain and governed by a single forest-wide schema.',
        subgroups: [
          {
            heading: 'Trees, Forests & Boundaries',
            bullets: [
              'Domain Tree: Domains sharing a contiguous DNS namespace (e.g., adatum.com and child atl.adatum.com).',
              'Forest: One or more domain trees (e.g., adatum.com + fabrikam.com) sharing a common directory schema and global catalog.',
              'Security Boundary: No user outside the forest can access resources inside by default; all domains inside a forest automatically trust each other.',
              'Replication Boundary: Boundary for Configuration partition, Schema partition, and Global Catalog. Applications requiring incompatible schemas require separate forests.',
            ],
          },
          {
            heading: 'Four Objects Existing ONLY in the Forest Root Domain (Slide 13)',
            bullets: [
              '1. Schema Master role (only 1 per forest; only DC where schema changes can occur).',
              '2. Domain Naming Master role (only 1 per forest; required to add new domain names).',
              '3. Enterprise Admins group (contains forest root Administrator by default; member of local Administrators in every domain in the forest).',
              '4. Schema Admins group (empty by default; only Enterprise Admins or forest-root Domain Admins can add members; only Schema Admins can modify the Schema).',
            ],
          },
          {
            heading: 'AD DS Schema & Objects (Slides 16–17)',
            bullets: [
              'Often called the "blueprint for AD DS"—defines all object classes/types, attributes, data types, and syntax.',
              'Replicated from the Schema Master holder to every DC in the forest.',
              'You can create only objects defined in the schema, guaranteeing rigidly validated storage.',
            ],
          },
        ],
      },
      {
        id: 'ch3-sec4',
        title: '4. Domain Controllers, Global Catalog, Sign-In & Sites',
        slideRef: 'Slides 18–21',
        summary:
          'Domain controllers store Ntds.dit and SYSVOL, host Kerberos/KDC authentication, optionally serve the Global Catalog, and use AD DS Sites with DNS SRV records to direct clients to the nearest DC.',
        subgroups: [
          {
            heading: 'Domain Controllers & Databases (Slide 18)',
            bullets: [
              'All DCs except RODCs store a read/write copy of Ntds.dit (the AD DS database) and the SYSVOL folder (containing GPO template settings and files).',
              'Hosts Kerberos authentication service and Key Distribution Center (KDC), which issues Ticket-Granting Tickets (TGTs) during sign-in.',
            ],
          },
          {
            heading: 'Global Catalog (Slide 19)',
            bullets: [
              'Partial, read-only, searchable copy of all objects across every domain in the forest.',
              'Used for cross-domain object queries, Universal Principal Name (UPN) sign-ins, and Microsoft Exchange Server address books.',
              'By default, only the first DC in the forest root domain is a Global Catalog server; additional GCs should be configured for multi-domain search performance.',
            ],
          },
          {
            heading: '6-Step AD DS Sign-In Process (Slide 20 Diagram)',
            bullets: [
              '1. User account authenticates to the Domain Controller.',
              '2. Domain Controller returns a TGT (Ticket-Granting Ticket) back to the client.',
              '3. Client uses the TGT to apply for access to the workstation.',
              '4. Domain Controller grants access to the workstation.',
              '5. Client uses the TGT to apply for access to the server.',
              '6. Domain Controller returns access to the server.',
            ],
          },
          {
            heading: 'Sites & DNS SRV Record Lookup Order (Slide 21)',
            bullets: [
              'Clients locate a DC by querying DNS SRV records. Response priority order:',
              '(1) List of DCs in the same site as the client.',
              '(2) List of DCs in the next closest site WITHOUT an RODC (if no DC is available locally and the "Try Next Closest Site" Group Policy setting is enabled).',
              '(3) Random list of available DCs in the domain.',
              'Define separate sites whenever locations are separated by slow or unreliable WAN links (e.g., branch office vs. main data center) to control replication and logon traffic.',
            ],
          },
        ],
      },
    ],
  },
];
