import { Code, Lock, Zap, Server, Clock } from '@geist-ui/react-icons';
import Shield from '@/components/Shield';
import { FeatureProps } from 'types/interfaces';

const features: FeatureProps[] = [
  {
    feature:
      "Password protect any website only with a single line of code. That's it, really!!",
    children: <Code />,
  },
  {
    feature:
      'No database, backend or server side code is required. Everything is taken care by StaticShield',
    children: <Server />,
  },
  {
    feature:
      'From signup to password protecting your site, it takes only 3 minutes!',
    children: <Clock />,
  },
  {
    feature:
      'The quickest way to set up password login page, hosted on StaticShield',
    children: <Shield />,
  },
  {
    feature:
      'StaticShield is framework agnostic. It works with the framework of your choice',
    children: <Zap />,
  },
  {
    feature:
      'StaticShield never stores your site password in plain text, only a salted bcrypt hash of it',
    children: <Lock />,
  },
];

export default features;
