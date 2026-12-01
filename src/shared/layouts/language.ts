import { createContext, useContext } from 'react'

export const LanguageContext = createContext<'fa' | 'en'>('fa')
export const useEnglish = () => useContext(LanguageContext) === 'en'
