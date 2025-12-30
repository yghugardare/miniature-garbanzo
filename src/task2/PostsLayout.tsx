import { Button } from "@/components/ui/button";
import { useState } from "react";
import FixedCode from "./FixedCode";
import ProblematicCode from "./ProblematicCode";
import type { Category } from "./types";

const categories: { label: string; value: Category }[] = [
  { label: "Technology", value: "technology" },
  { label: "Design", value: "design" },
  { label: "Productivity", value: "productivity" },
  { label: "Empty Category", value: "empty" },
];

const PostsLayout = () => {
  const [category, setCategory] = useState<Category>("technology");

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Category Selection */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-stone-900 mb-3">
          Select a Category
        </h2>
        <div className="flex gap-2">
          {categories.map((cat) => (
            <Button
              key={cat.value}
              variant={category === cat.value ? "default" : "outline"}
              onClick={() => setCategory(cat.value)}
              className={
                category === cat.value
                  ? "bg-stone-900 hover:bg-stone-800"
                  : "border-stone-300"
              }
            >
              {cat.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Side by Side Comparison */}
      <div className="flex gap-6">
        <ProblematicCode category={category} />
        <FixedCode category={category} />
      </div>

      {/* Instructions */}
      <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
        <h4 className="font-medium text-amber-800 mb-2">
          How to see the bug in action:
        </h4>
        <ol className="text-sm text-amber-700 list-decimal list-inside space-y-1">
          <li>Click category buttons rapidly (e.g., Technology → Design → Productivity)</li>
          <li>Watch the left panel (Problem) - it may show wrong category posts</li>
          <li>The right panel must display the fixed code</li>
        </ol>
      </div>
    </div>
  );
};

export default PostsLayout;