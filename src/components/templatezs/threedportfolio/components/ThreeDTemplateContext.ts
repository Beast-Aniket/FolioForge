import { createContext } from 'react';
import { PortfolioDetails } from '../../templates';

export const ThreeDTemplateContext = createContext<PortfolioDetails | null>(null);
