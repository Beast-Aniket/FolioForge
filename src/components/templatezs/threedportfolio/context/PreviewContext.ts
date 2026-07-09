import { createContext, useContext } from 'react';

export const PreviewContext = createContext<boolean>(false);
export const useIsPreview = () => useContext(PreviewContext);
