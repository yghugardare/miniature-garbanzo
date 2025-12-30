import { useEffect, useState } from "react";
import { getPosts } from "./apiPosts";
import CommonUI from "./CommonUI";
import type { Category, Post } from "./types";

interface ProblematicCodeProps {
  category: Category;
}

const ProblematicCode = ({ category }: ProblematicCodeProps) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    setIsLoading(true);
    setError(undefined);

    async function fetchPosts() {
      try {
        const data = await getPosts(category);
 
        setPosts(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch posts");
      } finally {
        setIsLoading(false);
      }
    }

    fetchPosts();
  }, [category]);

  const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <CommonUI
        categoryHeader="Problem: useEffect with Bugs"
        categoryTitle={categoryTitle}
        isLoading={isLoading}
        error={error}
        posts={posts}
        problem={true}
    />
  );
};

export default ProblematicCode;