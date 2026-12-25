import Image from 'next/image';
import { Text } from '@geist-ui/react';
import logo from '../public/staticshield.png';

export default function Logo() {
  return (
    <>
      <Image src={logo} alt='' width={30} height={30} />
      <Text b p className='ml-2 text-2xl'>
        Static
        <span className='px-1 bg-gray-900 rounded-md text-gray-50'>Shield</span>
      </Text>
      <sup className='ml-1 text-gray-500'>BETA</sup>
    </>
  );
}
