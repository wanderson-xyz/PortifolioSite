import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const revealElements = () => {
      const reveals = document.querySelectorAll('.scroll-reveal');
      
      reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
          element.classList.add('revealed');
        }
      });
    };
    
    // Initial check
    revealElements();
    
    // Add scroll listener
    const handleScroll = () => {
      revealElements();
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
}
