import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Newspaper, Plus, ExternalLink, Sparkles } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";

export default function News() {
  const { data: news, isLoading } = trpc.news.list.useQuery({ limit: 50 });
  const { data: unreadCount } = trpc.news.unreadCount.useQuery();

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">News & Insights</h1>
          <p className="text-muted-foreground">
            Customer-related news with AI analysis
            {unreadCount ? ` • ${unreadCount} unread` : ""}
          </p>
        </div>
        <Button onClick={() => alert("Feature coming soon")}>
          <Plus className="h-4 w-4 mr-2" />
          Add News
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Latest News</CardTitle>
          <CardDescription>News articles related to your customers</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-20 w-full" />)}
            </div>
          ) : news && news.length > 0 ? (
            <div className="space-y-4">
              {news.map(item => (
                <div key={item.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${
                        item.sentiment === 'positive' ? 'bg-green-100' :
                        item.sentiment === 'negative' ? 'bg-red-100' : 'bg-blue-100'
                      }`}>
                        <Newspaper className={`h-5 w-5 ${
                          item.sentiment === 'positive' ? 'text-green-600' :
                          item.sentiment === 'negative' ? 'text-red-600' : 'text-blue-600'
                        }`} />
                      </div>
                      <div>
                        <h3 className="font-medium">{item.title}</h3>
                        {item.summary && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.summary}</p>
                        )}
                        <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                          <span>{item.sourceName || "Unknown source"}</span>
                          <span>•</span>
                          <span>{item.publishedDate ? new Date(item.publishedDate).toLocaleDateString() : "N/A"}</span>
                          {item.aiAnalysis && (
                            <>
                              <span>•</span>
                              <span className="flex items-center gap-1 text-primary">
                                <Sparkles className="h-3 w-3" />
                                AI Analyzed
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {!item.isRead && (
                        <span className="h-2 w-2 rounded-full bg-primary" />
                      )}
                      {item.sourceUrl && (
                        <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-muted-foreground">
              <Newspaper className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No news items yet</p>
              <p className="text-sm mt-1">Add news articles to track customer activities</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
