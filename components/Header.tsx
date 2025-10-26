import React from 'react';
import { useEtsy } from '../contexts/EtsyProvider';
import { Icon } from './Icon';
import Button from './Button';

const Header: React.FC = () => {
  const { isConnected, shopName, connect, disconnect } = useEtsy();

  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Icon name="logo" className="h-8 w-8 text-brand-primary" />
            <h1 className="text-2xl font-bold text-white">
              Visual Intelligence Suite
            </h1>
          </div>
          <div className="flex items-center">
            {isConnected ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-300 hidden sm:block">
                  Connected as <span className="font-semibold text-white">{shopName}</span>
                </span>
                <Button onClick={disconnect} variant="secondary" className="!py-1.5 !px-3">
                  Disconnect
                </Button>
              </div>
            ) : (
              <Button onClick={connect} className="!py-1.5 !px-3">
                <Icon name="etsy" className="h-5 w-5 mr-2" />
                Connect to Etsy
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
