'use client';
import { lazy, Suspense, useEffect } from "react";
import "./App.css";
import { PortfolioDetails } from "../templates";
import { ThreeDTemplateContext } from "./components/ThreeDTemplateContext";
import { LoadingProvider } from "./context/LoadingProvider";
import { PreviewContext } from "./context/PreviewContext";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));

interface TemplateProps {
  data: PortfolioDetails;
  isPreview?: boolean;
}

export default function ThreeDPortfolioTemplate({ data, isPreview = false }: TemplateProps) {
  useEffect(() => {
    if (!isPreview) {
      document.body.style.overflow = 'hidden';
      document.body.style.backgroundColor = '#0b080c';
      return () => {
        document.body.style.overflow = '';
        document.body.style.backgroundColor = '';
      };
    }
  }, [isPreview]);

  return (
    <PreviewContext.Provider value={isPreview}>
      <div className={`threed-portfolio-wrapper ${isPreview ? 'is-preview' : ''}`}>
        <ThreeDTemplateContext.Provider value={data}>
          <LoadingProvider isPreview={isPreview}>
            <Suspense fallback={<div className="text-white text-center py-20">Loading Scene...</div>}>
              <MainContainer>
                <Suspense fallback={null}>
                  <CharacterModel />
                </Suspense>
              </MainContainer>
            </Suspense>
          </LoadingProvider>
        </ThreeDTemplateContext.Provider>
      </div>
    </PreviewContext.Provider>
  );
}
