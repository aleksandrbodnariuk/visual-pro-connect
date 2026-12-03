import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { PostCard } from '@/components/feed/PostCard';
import { useFeedData } from '@/hooks/useFeedData';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Group } from '@/hooks/groups/useGroups';
import { EditPublicationModal } from '@/components/publications/EditPublicationModal';

interface Props {
  group: Group;
  currentUser: any;
  refreshKey: number;
}

const PAGE_SIZE = 10;

export function GroupFeed({ group, currentUser, refreshKey }: Props) {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const reqId = useRef(0);

  const fetchPage = useCallback(async (offset: number) => {
    const { data, error, count } = await supabase
      .from('posts')
      .select('*', { count: 'exact' })
      .eq('group_id', group.id)
      .order('created_at', { ascending: false })
      .range(offset, offset + PAGE_SIZE - 1);
    if (error) throw error;
    const list = data || [];
    const more = offset + list.length < (count ?? offset + list.length);
    const authorIds = [...new Set(list.flatMap((p: any) => [p.user_id, p.target_user_id]).filter(Boolean))] as string[];
    let authors: any[] = [];
    if (authorIds.length > 0) {
      const { data: a } = await supabase.rpc('get_safe_public_profiles_by_ids', { _ids: authorIds });
      authors = a || [];
    }
    return {
      more,
      list: list.map((p: any) => ({ ...p, author: authors.find((a) => a.id === p.user_id) || null, target: p.target_user_id ? authors.find((a) => a.id === p.target_user_id) || null : null })),
    };
  }, [group.id]);

  const load = useCallback(async () => {
    const id = ++reqId.current;
    setLoading(true);
    try {
      const { list, more } = await fetchPage(0);
      if (id !== reqId.current) return;
      setPosts(list);
      setHasMore(more);
    } catch {
      if (id === reqId.current) toast.error('Не вдалося завантажити дописи');
    } finally {
      if (id === reqId.current) setLoading(false);
    }
  }, [fetchPage]);

  useEffect(() => { load(); }, [load, refreshKey]);

  const loadMore = async () => {
    if (loadingMore) return;
    const id = reqId.current;
    setLoadingMore(true);
    try {
      const { list, more } = await fetchPage(posts.length);
      if (id !== reqId.current) return;
      setPosts((prev) => {
        const seen = new Set(prev.map((p) => p.id));
        return [...prev, ...list.filter((p) => !seen.has(p.id))];
      });
      setHasMore(more);
    } catch {
      toast.error('Не вдалося завантажити ще дописи');
    } finally {
      setLoadingMore(false);
    }
  };

  const postIds = useMemo(() => posts.map((p) => p.id), [posts]);
  const feed = useFeedData(postIds);

  const handleDelete = async (postId: string) => {
    const { error } = await supabase.from('posts').delete().eq('id', postId);
    if (error) { toast.error('Не вдалося видалити допис'); return; }
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    toast.success('Допис видалено');
  };

  const [editPost, setEditPost] = useState<any | null>(null);
  const canTagGreeting = !!(group as any).song_orders_enabled;

  const handleEdit = (postId: string) => {
    const p = posts.find((x) => x.id === postId);
    if (!p) return;
    setEditPost({
      id: p.id, content: p.content || '', media_url: p.media_url, media_urls: p.media_urls, category: p.category,
      video_orientation: p.video_orientation ?? null,
      target: p.target_user_id ? { id: p.target_user_id, full_name: p.target?.full_name || null, avatar_url: p.target?.avatar_url || null } : null,
    });
  };

  const editModal = (
    <EditPublicationModal
      open={!!editPost}
      onOpenChange={(o) => { if (!o) setEditPost(null); }}
      post={editPost}
      allowGreeting={canTagGreeting}
      onSuccess={() => load()}
    />
  );

  if (loading) {
    return (
      <div className="space-y-4" aria-label="Завантаження дописів" aria-busy="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-lg border bg-card p-4 space-y-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-3 w-1/3" />
                <Skeleton className="h-3 w-1/5" />
              </div>
            </div>
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="h-48 w-full rounded-md" />
          </div>
        ))}
      </div>
    );
  }
  if (posts.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed rounded-lg text-muted-foreground">
        У групі ще немає дописів
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {posts.map((post) => {
        const asGroup = !!post.posted_as_group;
        const author = post.author;
        return (
          <PostCard
            key={post.id}
            id={post.id}
            author={{
              id: asGroup ? group.created_by : post.user_id,
              name: asGroup ? group.name : (author?.full_name || 'Користувач'),
              avatarUrl: asGroup ? (group.avatar_url || '') : (author?.avatar_url || ''),
              profession: asGroup ? '' : (author?.title || ''),
            }}
            groupInfo={{ id: group.id, name: group.name, avatarUrl: group.avatar_url || '', postedAsGroup: asGroup }}
            greetingFor={post.target_user_id ? { id: post.target_user_id, name: post.target?.full_name || 'іменинника' } : null}
            imageUrl={post.media_url || undefined}
            imageUrls={post.media_urls}
            caption={post.content || ''}
            pollId={post.poll_id ?? null}
            videoOrientation={post.video_orientation ?? null}
            likes={post.likes_count || 0}
            comments={post.comments_count || 0}
            timeAgo="щойно"
            currentUser={currentUser}
            onDelete={handleDelete}
            onEdit={handleEdit}
            feedComments={feed.getCommentsForPost(post.id)}
            postLikesData={feed.getPostLikes(post.id)}
            getCommentLikes={feed.getCommentLikes}
            onTogglePostReaction={feed.togglePostReaction}
            onToggleCommentReaction={feed.toggleCommentReaction}
            onEditComment={feed.editComment}
            onDeleteComment={feed.deleteComment}
            postShareData={feed.getPostShare(post.id)}
            onToggleShare={feed.toggleShare}
          />
        );
      })}
      {hasMore && (
        <div className="flex flex-col items-stretch gap-2 border-t px-1 pb-safe-nav pt-4 sm:items-center sm:pb-0">
          <p className="text-sm text-muted-foreground">Є ще публікації</p>
          <Button variant="outline" onClick={loadMore} disabled={loadingMore} className="min-h-11 w-full px-6 sm:w-auto">
            {loadingMore ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Завантаження…</> : 'Показати ще'}
          </Button>
        </div>
      )}
      {!hasMore && posts.length >= PAGE_SIZE && (
        <p className="border-t pt-4 text-center text-sm text-muted-foreground">
          Ви переглянули всі публікації групи
        </p>
      )}
      {editModal}
    </div>
  );
}
