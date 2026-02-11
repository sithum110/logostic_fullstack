export interface NavLink {
    label: string;
    href: string;
}

export interface CompanyInfo {
    phone: string;
    email: string;
    address: string;
    tagline: string;
}

export interface Service {
    id: string;
    title: string;
    description: string;
    iconName: string;
}

export interface Stat {
    label: string;
    value?: string;
    iconName?: string;
}

export interface Testimonial {
    id: number;
    name: string;
    company: string;
    content: string;
    rating: number;
}

export const NAV_LINKS: NavLink[] = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Resources', href: '/resources' },
    { label: 'Apply', href: '/apply' },
    { label: 'Contact', href: '/contact' },
];

export const COMPANY_INFO: CompanyInfo = {
    phone: '647-617-9069',
    email: 'info@airdroplogistics.com',
    address: 'Grande Prairie, Alberta',
    tagline: '#1 Your Trusted Partner for Logistics Excellence',
};

export interface SocialLink {
    platform: string;
    url: string;
    iconName: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
    {
        platform: 'LinkedIn',
        url: 'https://www.linkedin.com/company/airdroplogistics/',
        iconName: 'Linkedin',
    },
    {
        platform: 'Facebook',
        url: 'https://share.google/P3ZyjDnjXTH8AeeOW',
        iconName: 'Facebook',
    },
];

export const SERVICES: Service[] = [
    {
        id: 'same-day',
        title: 'Same Day Delivery',
        description: 'Fast and dependable solutions to ensure packages arrive without delay.',
        iconName: 'Clock',
    },
    {
        id: 'b2c',
        title: 'Business to Customer',
        description: 'Delivering directly to customers with exceptional service.',
        iconName: 'Users',
    },
    {
        id: 'dedicated-routes',
        title: 'Dedicated Routes',
        description: 'Customized delivery routes tailored to specific business needs.',
        iconName: 'MapPin',
    },
    {
        id: 'rush-hour',
        title: 'Rush Hour Deliveries',
        description: 'Fast deliveries during peak traffic times.',
        iconName: 'Zap',
    },
    {
        id: 'b2b',
        title: 'Business to Business',
        description: 'Streamlined logistics services designed for seamless B2B operations.',
        iconName: 'Building2',
    },
];

export const STATS: Stat[] = [
    { label: 'Worldwide Service', iconName: 'Globe' },
    { label: 'On Time Delivery', iconName: 'CheckCircle' },
    { label: '24/7 Support', iconName: 'Headphones' },
];

export const TESTIMONIALS: Testimonial[] = [
    {
        id: 1,
        name: 'Sarah Jenkins',
        company: 'Procurement Director, TechGlobal',
        content: 'Airdrop Logistics transformed our supply chain. Their same-day delivery options saved us during our peak season.',
        rating: 5,
    },
    {
        id: 2,
        name: 'David Chen',
        company: 'Owner, Chen Imports',
        content: 'Reliable, transparent, and always on time. The tracking system is fantastic, and the drivers are professional.',
        rating: 5,
    },
    {
        id: 3,
        name: 'Michael Ross',
        company: 'Logistics Manager, BuildWell Inc.',
        content: 'We have moved heavy machinery with many carriers, but Airdrop is by far the safest and most communicative team we have worked with.',
        rating: 5,
    },
];

export interface BlogPost {
    id: string;
    title: string;
    category: 'Guides' | 'Industry News' | 'Company Updates';
    date: string;
    excerpt: string;
    image: string;
}

export const BLOG_POSTS: BlogPost[] = [
    {
        id: '1',
        title: '5 Tips for Efficient Holiday Shipping',
        category: 'Guides',
        date: 'Oct 24, 2025',
        excerpt: 'The holiday season is the busiest time of year for logistics. Learn how to prepare your supply chain to handle the surge.',
        image: '/images/blog-holiday.jpg', // Placeholder
    },
    {
        id: '2',
        title: 'Understanding Freight Classes',
        category: 'Guides',
        date: 'Oct 10, 2025',
        excerpt: 'Confused by freight classes? We break down the NMFC codes and help you avoid costly reclassification fees.',
        image: '/images/blog-freight.jpg', // Placeholder
    },
    {
        id: '3',
        title: 'The Future of Last-Mile Delivery',
        category: 'Industry News',
        date: 'Sep 28, 2025',
        excerpt: 'From drones to autonomous vehicles, explore the technologies that are reshaping how packages reach your doorstep.',
        image: '/images/blog-lastmile.jpg', // Placeholder
    },
    {
        id: '4',
        title: 'Airdrop Expands to Western Canada',
        category: 'Company Updates',
        date: 'Sep 15, 2025',
        excerpt: 'We are thrilled to announce our new distribution centers in Calgary and Vancouver to better serve our western clients.',
        image: '/images/blog-expansion.jpg', // Placeholder
    },
    {
        id: '5',
        title: 'Reducing Your Carbon Footprint in Logistics',
        category: 'Guides',
        date: 'Aug 30, 2025',
        excerpt: 'Sustainable shipping is more than a trend. Discover actionable steps to make your logistics operations eco-friendly.',
        image: '/images/blog-green.jpg', // Placeholder
    },
    {
        id: '6',
        title: 'Global Supply Chain Trends for 2026',
        category: 'Industry News',
        date: 'Aug 12, 2025',
        excerpt: 'Experts predict major shifts in global trade. Stay ahead of the curve with our analysis of the upcoming year.',
        image: '/images/blog-trends.jpg', // Placeholder
    },
];

export interface Benefit {
    title: string;
    icon: string;
    desc: string;
}

export const DRIVER_BENEFITS: Benefit[] = [
    { title: 'Competitive Earnings', icon: 'DollarSign', desc: 'Earn top market rates with weekly payouts.' },
    { title: 'Flexible Schedule', icon: 'Clock', desc: 'Choose shifts that fit your life. Full-time or part-time.' },
    { title: 'Modern Fleet', icon: 'Truck', desc: 'Drive our maintained vehicles or bring your own.' },
];

export interface HiringStep {
    step: string;
    title: string;
    desc: string;
}

export const HIRING_PROCESS: HiringStep[] = [
    { step: '01', title: 'Apply Online', desc: 'Select a job below and fill out the form.' },
    { step: '02', title: 'Screening', desc: 'Quick background check & interview.' },
    { step: '03', title: 'Start Driving', desc: 'Get your route and start earning.' },
];

export interface JobPosition {
    id: string;
    title: string;
    location: string;
    type: string;
    salary: string;
}

export const OPEN_POSITIONS: JobPosition[] = [
    { id: '1', title: 'Long-Haul Truck Driver', location: 'Grande Prairie, AB', type: 'Full-time', salary: '$28 - $35 / hr' },
    { id: '2', title: 'Last-Mile Delivery Courier', location: 'Edmonton, AB', type: 'Contract', salary: 'Per Delivery' },
    { id: '3', title: 'Warehouse Associate', location: 'Grande Prairie, AB', type: 'Part-time', salary: '$22 / hr' },
];

export interface Milestone {
    year: string;
    description: string;
}

export const MILESTONES: Milestone[] = [
    {
        year: '2026',
        description: 'Expanding fleet to 50+ vehicles and launching new dedicated warehouse.',
    },
    {
        year: '2025',
        description: 'Reached 10,000+ successful deliveries and integrated AI route optimization.',
    },
    {
        year: '2024',
        description: 'Expanded service area to cover all of Northern Alberta.',
    },
    {
        year: '2023',
        description: 'Founded Airdrop Logistics with a single van and a vision for reliable shipping.',
    },
];
