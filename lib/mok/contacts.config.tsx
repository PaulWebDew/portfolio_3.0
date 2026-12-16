import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  LinkedIcon,
  MailIcon,
  PhoneIcon,
  TelegramIcon,
} from '@/assets/svg';

export interface IContact {
  link: string;
  label: string;
  icon: React.ReactNode;
  value?: string;
}

export const contactsData: IContact[] = [
  {
    link: 'mailto:paulwebdew@gmail.com',
    label: 'E-mail',
    icon: <MailIcon className="w-4 hauto" />,
    value: 'paulwebdew@gmail.com',
  },
  {
    link: 'https://t.me/PaulWebDew',
    label: 'Telegram',
    icon: <TelegramIcon className="w-4 hauto" />,
    value: '@PaulWebDew',
  },
  {
    link: 'tel:+375336570090',
    label: 'Phone',
    icon: <PhoneIcon className="w-4 hauto" />,
    value: '+375336570090',
  },
  {
    link: 'https://www.instagram.com/pavelwolfleader?igsh=NTBkeHpha3A5dnlv',
    label: 'Instagram',
    icon: <InstagramIcon className="w-4 hauto" />,
    value: 'pavelwolfleader',
  },
  {
    link: 'https://www.facebook.com/share/17foPRxQAy/',
    label: 'Facebook',
    icon: <FacebookIcon className="w-4 hauto" />,
    value: 'pavel.mikhuta',
  },
  {
    link: 'https://github.com/PaulWebDew',
    label: 'GitHub',
    icon: <GithubIcon className="w-4 hauto" />,
    value: 'PaulWebDew',
  },
  {
    link: 'https://www.linkedin.com/in/pavel-mikhuta-2b6559254/',
    label: 'LinkedIn',
    icon: <LinkedIcon className="w-4 hauto" />,
    value: 'pavel-mikhuta',
  },
];
