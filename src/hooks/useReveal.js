import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Fades in every `.reveal` element as it scrolls into view; re-runs on route change.
// Marks with an attribute, not a class: React rewrites className on re-render (e.g. a
// card toggling is-active), which would drop a class added here and hide the element.
export default function useReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal:not([data-revealed])');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.setAttribute('data-revealed', ''));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', '');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
}
