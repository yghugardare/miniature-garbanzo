import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Loader2 } from "lucide-react";
import type { Post } from "./types";

interface CommonUIProps {
    categoryHeader: string,
    categoryTitle: string,
    isLoading: boolean,
    error?: string,
    posts: Post[],
    problem?: boolean,
}

function CommonUI({
    categoryHeader,
    categoryTitle,
    isLoading,
    error,
    posts,
    problem = false
} :CommonUIProps) {
  return (
    <Card className={`flex-1 border-t-4 ${problem ? "border-t-red-300" : "border-t-green-300"}`}>
      <CardHeader className={`py-3 ${problem ? "bg-red-50" : "bg-green-50"}`}>
        <CardTitle className={`text-base font-medium ${problem ? "text-red-800" : "text-green-800"}`}>
          {categoryHeader}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-4">
        <h3 className="text-xl font-semibold text-stone-900 mb-4">
          {categoryTitle} Posts
        </h3>

        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-6 w-6 animate-spin text-stone-400" />
          </div>
        )}

        {error && (
          <div className="flex items-center gap-2 text-red-600 py-4">
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>
        )}

        {!isLoading && !error && posts.length === 0 && (
          <p className="text-stone-500 py-4">No posts found.</p>
        )}

        {!isLoading && !error && posts.length > 0 && (
          <div className="space-y-3">
            {posts.map((post) => (
              <Card key={post.id} className="border-l-4 border-l-stone-300">
                <CardHeader className="pb-2 pt-3">
                  <CardTitle className="text-base font-semibold text-stone-900">
                    {post.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pb-3">
                  <p className="text-sm text-stone-600">{post.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default CommonUI