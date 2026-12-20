import profileImg from "../assets/profile.svg";
import toon1 from "../assets/toon1.svg";
import linkedin from "../assets/linkedin.svg";
import github from "../assets/github.svg";
import gmail from "../assets/gmail.svg";

import expansionCard from "../assets/expansion-card-variant.svg";
import tabletCellphone from "../assets/tablet-cellphone.svg";
import cloudTags from "../assets/cloud-tags.svg";
import toolsIcon from "../assets/tools.svg";
import cIcon from "../assets/icons8-c-programming.svg";
import cppIcon from "../assets/icons8-c++.svg";
import bashIcon from "../assets/icons8-bash.svg";
import pythonIcon from "../assets/icons8-python.svg";
import reactNativeIcon from "../assets/icons8-react-native.svg";
import jsIcon from "../assets/icons8-javascript.svg";
import tsIcon from "../assets/icons8-typescript.svg";
import xdIcon from "../assets/icons8-adobe-xd.svg";
import nodeIcon from "../assets/icons8-node-js.svg";
import awsIcon from "../assets/icons8-aws.svg";
import gcpIcon from "../assets/icons8-google-cloud-platform.svg";
import jiraIcon from "../assets/icons8-jira.svg";
import confluenceIcon from "../assets/icons8-confluence.svg";
import perforceIcon from "../assets/perforce-icon.svg";

import mapsImg from "../assets/maps-1.svg";
import indoorImg from "../assets/indoor.svg";
import configuratorImg from "../assets/configurator.svg";
import pythonAppImg from "../assets/python_app.png";
import screenshotImg from "../assets/screenshot.png";

import googlePlayBadge from "../assets/google_play_link.svg";
import appStoreBadge from "../assets/app_store_link.svg";
import githubBadge from "../assets/github_link.svg";
import youtubeBadge from "../assets/youtube_link.svg";
import unreleased1 from "../assets/unreleased_1.svg";
import unreleased2 from "../assets/unreleased_2.svg";

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------

export interface Social {
  label: string;
  href: string;
  icon: string;
}

export const profile = {
  name: "Mark Rey Agan",
  firstName: "Mark",
  role: "Software Engineer",
  location: "Consolacion, Cebu, PH",
  bio1: "My name is Mark Rey Agan. I am constantly seeking new interests and opportunities for growth and am not one to shy away from challenges.",
  bio2: "Whether it's tackling complex problems at work, taking on new and exciting projects, or pursuing personal goals, I embrace each challenge with enthusiasm and determination.",
  overview: [
    "Linux Kernel and Bootloader Firmware",
    "React Native Mobile Development",
    "UI/UX Designing",
    "Outdoor and indoor positioning / tracking",
  ],
  years: "6+",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mark-rey-agan/", icon: linkedin },
    { label: "GitHub", href: "https://github.com/markurei", icon: github },
    { label: "Email", href: "mailto:markagan07@gmail.com", icon: gmail },
  ] as Social[],
  image: profileImg,
  toon: toon1,
};

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------

export type SkillLevel = "Expert" | "Advanced" | "Working";

export interface Skill {
  name: string;
  icon: string;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  skills: Skill[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "embedded",
    title: "Embedded Firmware",
    subtitle: "4 years, ongoing",
    icon: expansionCard,
    skills: [
      { name: "C Programming", icon: cIcon, level: "Advanced" },
      { name: "Bash Scripting", icon: bashIcon, level: "Working" },
      { name: "C++ Programming", icon: cppIcon, level: "Working" },
      { name: "Python Programming", icon: pythonIcon, level: "Working" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    subtitle: "6+ years",
    icon: tabletCellphone,
    skills: [
      { name: "React Native", icon: reactNativeIcon, level: "Expert" },
      { name: "JavaScript", icon: jsIcon, level: "Advanced" },
      { name: "TypeScript", icon: tsIcon, level: "Advanced" },
      { name: "Adobe XD", icon: xdIcon, level: "Working" },
    ],
  },
  {
    id: "backend",
    title: "Back-end Technologies",
    subtitle: "1 year",
    icon: cloudTags,
    skills: [
      { name: "Node.js", icon: nodeIcon, level: "Advanced" },
      { name: "Amazon Web Services", icon: awsIcon, level: "Working" },
      { name: "Google Cloud Platform", icon: gcpIcon, level: "Working" },
    ],
  },
  {
    id: "tools",
    title: "Productivity / Utility Tools",
    subtitle: "2018 – Present",
    icon: toolsIcon,
    skills: [
      { name: "JIRA", icon: jiraIcon, level: "Working" },
      { name: "Confluence", icon: confluenceIcon, level: "Working" },
      { name: "Perforce", icon: perforceIcon, level: "Working" },
      { name: "GitHub", icon: github, level: "Advanced" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Experience
// ---------------------------------------------------------------------------

export interface Company {
  name: string;
  sub: string;
  role: string;
  period: string;
}

export const companies: Company[] = [
  {
    name: "Spingine Corporation",
    sub: "A start-up company based in Cebu City, PH",
    role: "Mobile Applications Developer",
    period: "2018 – 2020",
  },
  {
    name: "Kyocera Document Solutions Development PH",
    sub: "An international company based in Osaka, Japan",
    role: "Embedded Firmware Engineer",
    period: "2021 – Present",
  },
];

export interface JobSection {
  title: string;
  subtitle: string;
  items: string[];
}

export interface JobBlock {
  title: string;
  company: string;
  subtitle: string;
  sections: JobSection[];
}

export const kyocera: JobBlock = {
  title: "Firmware Engineer",
  company: "@ Kyocera",
  subtitle: "Low and High-end Printer Firmware",
  sections: [
    {
      title: "Team Leader Responsibilities",
      subtitle: "OS Leader for new printer models",
      items: [
        "Support the Project Leader during the entire lifecycle of firmware development",
        "Oversee sprints for OS tasks and support team members to meet the overall schedule set by the Project Leader",
        "Provide guidance and support team members on technical issues during implementations",
        "Manage and coordinate the work of team members, escalating high-risk issues to the Project Leader",
        "Coordinate with component leaders on task schedule creation to meet the milestones set by the Project Leader",
        "Prepare documents and progress tracking materials for weekly status reporting",
        "Ensure the firmware meets required specifications — code reviews and test scenario creation",
        "Encourage innovation and generate ideas with code efficiency and performance in mind",
      ],
    },
    {
      title: "Linux OS Drivers Handled",
      subtitle: "Kernel and Bootloader drivers",
      items: [
        "Automatic Memory Check (AMC)",
        "Real Time Clock (RTC)",
        "General-Purpose Input/Output (GPIO)",
        "Non-volatile Flash Storage (NAND)",
        "Non-volatile SD Card Storage (MMC)",
        "Trusted Module Platform (TPM)",
        "Internet Protocol Security (IPsec)",
        "Ethernet and WLAN",
        "Board bring-up for new printer models",
      ],
    },
  ],
};

export const spingine: JobBlock = {
  title: "Mobile App Developer",
  company: "@ Spingine",
  subtitle: "Asset Tracking and Logistics Applications",
  sections: [
    {
      title: "Back-end APIs Developed",
      subtitle: "APIs for asset tracking",
      items: [
        "Register new assets",
        "Get asset information",
        "Update / delete existing assets",
        "Register new vehicle drivers",
        "Get vehicle driver information",
        "Update / delete existing vehicle drivers",
        "Get nearby assets from a location",
        "Get existing geofence data from a location",
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Projects
// ---------------------------------------------------------------------------

export interface Badge {
  label: string;
  href: string;
  icon: string;
}

export interface Feature {
  text: string;
  link?: { label: string; href: string };
}

export interface Project {
  name: string;
  role: string;
  image: string;
  badges: Badge[];
  features: Feature[];
}

export const spingineProjects: Project[] = [
  {
    name: "GPS Asset Tracker",
    role: "Lead Developer & UI/UX Designer",
    image: mapsImg,
    badges: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.spingine.xeleqt.tracker", icon: googlePlayBadge },
      { label: "App Store", href: "https://apps.apple.com/ph/app/xeleqt-mobility-manager/id6477284741", icon: appStoreBadge },
    ],
    features: [
      { text: "GPS location and speed with Google Maps overlay" },
      { text: "Uses AWS Cognito for user authentication", link: { label: "AWS Cognito", href: "https://aws.amazon.com/cognito/" } },
      { text: "Uses AWS DynamoDB as database", link: { label: "AWS DynamoDB", href: "https://aws.amazon.com/dynamodb/" } },
      { text: "Uses AWS S3 cloud storage for big data", link: { label: "AWS S3", href: "https://aws.amazon.com/s3/" } },
      { text: "Uses MQTT pub/sub for live data streaming", link: { label: "MQTT", href: "https://www.hivemq.com/blog/mqtt-essentials-part2-publish-subscribe/" } },
    ],
  },
  {
    name: "High-Precision Indoor Tracker",
    role: "Solo Developer & UI/UX Designer",
    image: indoorImg,
    badges: [{ label: "Unreleased", href: "#", icon: unreleased1 }],
    features: [
      { text: "Uses UWB for the actual position data" },
      { text: "Uses Bluetooth LE for communication" },
      { text: "Tracking hardware uses the DWM1001C module", link: { label: "DWM1001C", href: "https://www.qorvo.com/products/p/DWM1001C" } },
      { text: "Can set up the trackers as tags or anchors" },
      { text: "Uses three.js for map visualization", link: { label: "three.js", href: "https://threejs.org/" } },
      { text: "Showed a working demo in a conference" },
    ],
  },
  {
    name: "GPS Tracker Configurator",
    role: "Lead Developer & UI/UX Designer",
    image: configuratorImg,
    badges: [{ label: "Unreleased", href: "#", icon: unreleased2 }],
    features: [
      { text: "Uses WiFi connection for communication" },
      { text: "Can send commands to the GPS tracker" },
      { text: "Can set up the initial settings of the tracker" },
      { text: "Displays status and information of the tracker" },
    ],
  },
];

export const personalProjects: Project[] = [
  {
    name: "Steam Input Disabler",
    role: "Python · Tkinter · Linux / Windows",
    image: pythonAppImg,
    badges: [
      { label: "GitHub Repo", href: "https://github.com/markurei/steam-input-disabler", icon: githubBadge },
      { label: "YouTube Tutorial", href: "https://www.youtube.com/watch?v=RpT9S-KXoWw", icon: youtubeBadge },
    ],
    features: [
      { text: "Disables the Steam input for non-Steam games" },
      { text: "Created using Python and Tkinter" },
      { text: "Has an AppImage build for Linux" },
      { text: "Modifies the config files of Steam directly" },
      { text: "Auto detection of the current logged-in user" },
      { text: "Created with the Steam Deck in mind" },
    ],
  },
  {
    name: "EZ Downloader",
    role: "Python · Tkinter · Windows",
    image: screenshotImg,
    badges: [
      { label: "GitHub Repo", href: "https://github.com/markurei/ez-downloader", icon: githubBadge },
    ],
    features: [
      { text: "Easily downloads games from specific sites" },
      { text: "Created using Python and Tkinter" },
      { text: "Has an executable for Windows" },
      { text: "Scrapes the URLs and gets the direct links" },
      { text: "Supports multi-threading" },
    ],
  },
];

// ---------------------------------------------------------------------------
// Education (wired up, not shown in the app yet — see App.tsx)
// ---------------------------------------------------------------------------

export interface EducationItem {
  school: string;
  detail: string;
  year: string;
}

export const education: EducationItem[] = [
  {
    school: "Punta National High School",
    detail: "Punta, Dipolog City",
    year: "2012",
  },
  {
    school: "Cebu Institute of Technology - University",
    detail: "Bachelor of Science in Computer Engineering",
    year: "2017",
  },
];
