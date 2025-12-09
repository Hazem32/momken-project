export type goals = {
    image: string;
    title: string;
    description: string;
}

export type counters = {
    icon: string;
    value: number;
    label: string;
}

export type values = {
    image: string;
    title: string;
}

export type cards = {
    image: string;
    title: string;
    description: string;
}

export type CarouselItem = {
  image: string;
  text?: string;
};

export type VolunteerSectionProps = {
    backgroundImage: string;
}

export type Protocol = {
    image: string;
    org: string;
    description: string;
    note: string
}