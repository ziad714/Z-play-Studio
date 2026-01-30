import { useAuth } from "@/hooks/use-auth";
import { useLanguage } from "@/lib/language-context";
import { useGames, useCreateGame, useUpdateGame, useDeleteGame, useMessages, useDeleteMessage, useStats } from "@/hooks/use-games";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { NeonButton } from "@/components/ui/neon-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertGameSchema, type InsertGame, type Game } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Loader2, Plus, Edit, Trash2, CalendarIcon, MessageSquare, Gamepad, LayoutDashboard } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Dashboard() {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { t } = useLanguage();
  const [, setLocation] = useLocation();
  const { data: games, isLoading: gamesLoading } = useGames();
  const { data: messages, isLoading: messagesLoading } = useMessages();
  const { data: stats } = useStats();
  
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      setLocation("/api/login");
    }
  }, [isAuthenticated, authLoading, setLocation]);

  if (authLoading || gamesLoading || messagesLoading) return <div className="min-h-screen flex items-center justify-center text-primary"><Loader2 className="animate-spin w-12 h-12" /></div>;
  if (!isAuthenticated) return null;

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-display font-bold text-white uppercase tracking-widest border-l-4 border-primary pl-4 mb-2">
            {t('dash.title')}
          </h1>
          <p className="text-muted-foreground font-mono text-sm uppercase tracking-widest">Administrator Access Authorized</p>
        </div>
        <GameDialog />
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="glass-panel p-6 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
            <Gamepad className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Active Games</p>
            <p className="text-2xl font-display font-bold text-white">{stats?.totalGames || 0}</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500 border border-purple-500/20">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">Incoming Signals</p>
            <p className="text-2xl font-display font-bold text-white">{stats?.totalMessages || 0}</p>
          </div>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-500 border border-cyan-500/20">
            <LayoutDashboard className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground uppercase tracking-widest">System Status</p>
            <p className="text-lg font-mono font-bold text-cyan-400">NOMINAL</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="games" className="w-full">
        <TabsList className="bg-black/40 border border-white/10 p-1 mb-8">
          <TabsTrigger value="games" className="data-[state=active]:bg-primary data-[state=active]:text-black uppercase tracking-widest text-xs px-8">Games</TabsTrigger>
          <TabsTrigger value="messages" className="data-[state=active]:bg-primary data-[state=active]:text-black uppercase tracking-widest text-xs px-8">Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="games">
          <div className="glass-panel rounded-xl overflow-hidden border border-white/10">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-widest text-muted-foreground">
                  <tr>
                    <th className="p-4">Title</th>
                    <th className="p-4">Genre</th>
                    <th className="p-4">Release</th>
                    <th className="p-4 text-center">Featured</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {games?.map((game) => (
                    <tr key={game.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-bold text-white">{game.title}</td>
                      <td className="p-4 text-gray-400">{game.genre}</td>
                      <td className="p-4 text-gray-400">{format(new Date(game.releaseDate), 'MMM d, yyyy')}</td>
                      <td className="p-4 text-center">
                        {game.isFeatured && <span className="inline-block w-2 h-2 rounded-full bg-primary box-glow" />}
                      </td>
                      <td className="p-4 flex justify-end gap-2">
                        <GameDialog game={game} />
                        <DeleteGameButton id={game.id} />
                      </td>
                    </tr>
                  ))}
                  {games?.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-muted-foreground">
                        No games initialized in system.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="messages">
          <div className="grid grid-cols-1 gap-6">
            {messages?.map((msg) => (
              <div key={msg.id} className="glass-panel p-6 rounded-xl border border-white/10 group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-white font-bold">{msg.subject}</h3>
                    <p className="text-xs text-primary font-mono tracking-widest uppercase mb-1">{msg.name} ({msg.email})</p>
                    <p className="text-[10px] text-muted-foreground">{format(new Date(msg.createdAt!), 'PPP p')}</p>
                  </div>
                  <DeleteMessageButton id={msg.id} />
                </div>
                <div className="bg-black/30 p-4 rounded-lg border border-white/5">
                  <p className="text-gray-300 text-sm whitespace-pre-wrap">{msg.message}</p>
                </div>
              </div>
            ))}
            {messages?.length === 0 && (
              <div className="text-center p-20 glass-panel rounded-xl border border-white/10">
                <p className="text-muted-foreground italic">No incoming transmissions recorded.</p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ... GameDialog implementation remains same ...

function DeleteMessageButton({ id }: { id: number }) {
  const deleteMutation = useDeleteMessage();
  
  return (
    <Button 
      variant="ghost" 
      size="icon" 
      className="text-red-400 hover:text-red-300 hover:bg-red-900/20 opacity-0 group-hover:opacity-100 transition-opacity"
      onClick={() => {
        if (confirm("Purge this transmission from history?")) {
          deleteMutation.mutate(id);
        }
      }}
      disabled={deleteMutation.isPending}
    >
      <Trash2 className="w-4 h-4" />
    </Button>
  );
}

function GameDialog({ game }: { game?: Game }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const createMutation = useCreateGame();
  const updateMutation = useUpdateGame();
  
  const isEditing = !!game;
  const isPending = createMutation.isPending || updateMutation.isPending;

  const form = useForm<InsertGame>({
    resolver: zodResolver(insertGameSchema),
    defaultValues: {
      title: game?.title || "",
      description: game?.description || "",
      genre: game?.genre || "",
      rating: game?.rating || "",
      downloadUrl: game?.downloadUrl || "",
      imageUrl: game?.imageUrl || "",
      trailerUrl: game?.trailerUrl || "",
      isFeatured: game?.isFeatured || false,
      releaseDate: game ? new Date(game.releaseDate) : new Date(),
    },
  });

  const onSubmit = (data: InsertGame) => {
    if (isEditing) {
      updateMutation.mutate({ id: game.id, ...data }, {
        onSuccess: () => setOpen(false),
      });
    } else {
      createMutation.mutate(data, {
        onSuccess: () => {
          setOpen(false);
          form.reset();
        },
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {isEditing ? (
          <Button variant="ghost" size="icon" className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/20">
            <Edit className="w-4 h-4" />
          </Button>
        ) : (
          <NeonButton>
            <Plus className="w-4 h-4 mr-2" /> {t('dash.addGame')}
          </NeonButton>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl bg-[#0a0a0e] border-white/10 text-white">
        <DialogHeader>
          <DialogTitle className="text-xl font-display uppercase tracking-widest text-primary">
            {isEditing ? t('dash.editGame') : t('dash.addGame')}
          </DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} className="bg-black/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="genre"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Genre</FormLabel>
                    <FormControl>
                      <Input {...field} className="bg-black/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea {...field} className="bg-black/50 border-white/10 h-24" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URL (Landscape)</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="https://..." className="bg-black/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="downloadUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Download URL</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} className="bg-black/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
               <FormField
                control={form.control}
                name="releaseDate"
                render={({ field }) => (
                  <FormItem className="flex flex-col">
                    <FormLabel>Release Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={"outline"}
                            className={cn(
                              "pl-3 text-left font-normal bg-black/50 border-white/10 hover:bg-white/5",
                              !field.value && "text-muted-foreground"
                            )}
                          >
                            {field.value ? (
                              format(field.value, "PPP")
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 bg-background border-border" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) =>
                            date < new Date("1900-01-01")
                          }
                          initialFocus
                          className="bg-card text-card-foreground"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Rating (e.g. 9.5/10)</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} className="bg-black/50 border-white/10" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="isFeatured"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border border-white/10 p-4">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      Featured Game
                    </FormLabel>
                    <FormDescription>
                      This game will appear in the home page slider.
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-4">
              <Button type="button" variant="ghost" onClick={() => setOpen(false)}>{t('dash.cancel')}</Button>
              <NeonButton type="submit" disabled={isPending}>
                {isPending ? "Processing..." : t('dash.save')}
              </NeonButton>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

function DeleteGameButton({ id }: { id: number }) {
  const { t } = useLanguage();
  const deleteMutation = useDeleteGame();
  
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300 hover:bg-red-900/20">
          <Trash2 className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#0a0a0e] border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>{t('dash.confirmDelete')}</DialogTitle>
        </DialogHeader>
        <div className="flex justify-end gap-2 pt-4">
          <Button variant="ghost">{t('dash.cancel')}</Button>
          <Button 
            variant="destructive" 
            onClick={() => deleteMutation.mutate(id)}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? "Deleting..." : t('dash.deleteGame')}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
