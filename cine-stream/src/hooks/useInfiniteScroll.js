import { useEffect, useRef } from "react";

const useInfiniteScroll = (callback) => {
  const observerRef = useRef();

  const lastElementRef = (node) => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        callback();
      }
    });

    if (node) observerRef.current.observe(node);
  };

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  return lastElementRef;
};

export default useInfiniteScroll;