import React from 'react';
import { PortfolioDetails } from './templates';
import MinimalistTemplate from './minimalist/MinimalistTemplate';
import GSAPTemplate from './gsap/GSAPTemplate';
import ParallaxTemplate from './parallax/ParallaxTemplate';
import NeumorphicTemplate from './neumorphic/NeumorphicTemplate';
import ClaymorphicTemplate from './claymorphic/ClaymorphicTemplate';
import ThreeDTemplate from './tilt3d/ThreeDTemplate';
import GlassmorphicTemplate from './glassmorphic/GlassmorphicTemplate';
import NeonTemplate from './neon/NeonTemplate';
import AestheticTemplate from './aesthetic/AestheticTemplate';
import BentoTemplate from './bento/BentoTemplate';

import RetroTemplate from './retro/RetroTemplate';
import EditorialTemplate from './editorial/EditorialTemplate';
import ThreeDPortfolioTemplate from './threedportfolio/App';

interface TemplateRendererProps {
  templateId: string;
  data: PortfolioDetails;
  isPreview?: boolean;
}

export default function TemplateRenderer({ templateId, data, isPreview = false }: TemplateRendererProps) {
  switch (templateId) {
    case 'template-1':
      return <MinimalistTemplate data={data} />;
    case 'template-2':
      return <GSAPTemplate data={data} />;
    case 'template-3':
      return <ParallaxTemplate data={data} />;
    case 'template-4':
      return <NeumorphicTemplate data={data} />;
    case 'template-5':
      return <ClaymorphicTemplate data={data} />;
    case 'template-11':
      return <RetroTemplate data={data} />;
    case 'template-6':
      return <ThreeDTemplate data={data} />;
    case 'template-7':
      return <GlassmorphicTemplate data={data} />;
    case 'template-8':
      return <NeonTemplate data={data} />;
    case 'template-9':
      return <AestheticTemplate data={data} />;
    case 'template-10':
      return <BentoTemplate data={data} />;
    case 'template-12':
      return <EditorialTemplate data={data} />;
    case 'template-13':
      return <ThreeDPortfolioTemplate data={data} isPreview={isPreview} />;
    default:
      return <MinimalistTemplate data={data} />;
  }
}
