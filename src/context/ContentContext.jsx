import { createContext, useContext, useEffect, useState } from "react";
import { fetchPublicContent } from "../lib/contentApi";
import { getDefaultContent } from "../data/site";

const ContentContext = createContext({
  content: getDefaultContent(),
  loading: true,
  refresh: async () => {},
});

export function ContentProvider({ children }) {
  const [content, setContent] = useState(getDefaultContent());
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    setLoading(true);
    try {
      const data = await fetchPublicContent();
      setContent(data);
    } catch (_err) {
      setContent(getDefaultContent());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  return (
    <ContentContext.Provider value={{ content, loading, refresh }}>
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  return useContext(ContentContext);
}
