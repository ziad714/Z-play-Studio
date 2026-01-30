import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { useSubmitContact } from "@/hooks/use-games";
import { NeonButton } from "@/components/ui/neon-button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Mail, MapPin, Phone, Twitter, Instagram, Youtube } from "lucide-react";
import { insertMessageSchema } from "@shared/schema";

const contactSchema = insertMessageSchema;

export default function Contact() {
  const { t } = useLanguage();
  const { mutate: sendMessage, isPending } = useSubmitContact();

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof contactSchema>) => {
    sendMessage(data, {
      onSuccess: () => form.reset(),
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-20 container mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-5xl font-display font-bold text-white mb-8 uppercase tracking-wider">
            {t('contact.title')}
          </h1>
          
          <div className="space-y-8 mb-12">
            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/30">
                <Mail />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Email</p>
                <p className="text-lg">ziad.mohamedzaki20132@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-gray-300">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/30">
                <MapPin />
              </div>
              <div>
                <p className="text-sm text-gray-500 uppercase tracking-widest">Location</p>
                <p className="text-lg">Cairo, Egypt / Metaverse</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <h3 className="text-xl font-display text-white mb-6 uppercase">Connect With Us</h3>
            <div className="flex gap-4">
              {[
                { Icon: Twitter, color: "hover:text-cyan-400" },
                { Icon: Instagram, color: "hover:text-pink-500" },
                { Icon: Youtube, color: "hover:text-red-500" },
              ].map(({ Icon, color }, i) => (
                <a key={i} href="#" className={`p-3 glass-panel rounded-lg transition-colors text-white ${color}`}>
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-8 rounded-2xl border border-white/10 shadow-2xl"
        >
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary/80 uppercase text-xs tracking-widest">{t('contact.name')}</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-black/50 border-white/10 focus:border-primary/50 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary/80 uppercase text-xs tracking-widest">{t('contact.email')}</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" {...field} className="bg-black/50 border-white/10 focus:border-primary/50 text-white" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="subject"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-primary/80 uppercase text-xs tracking-widest">{t('contact.subject')}</FormLabel>
                    <FormControl>
                      <Input placeholder="Collaboration Request" {...field} className="bg-black/50 border-white/10 focus:border-primary/50 text-white" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-primary/80 uppercase text-xs tracking-widest">{t('contact.message')}</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Enter your message here..." {...field} className="bg-black/50 border-white/10 focus:border-primary/50 text-white min-h-[150px]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <NeonButton type="submit" className="w-full" disabled={isPending}>
                {isPending ? t('contact.sending') : t('contact.submit')}
              </NeonButton>
            </form>
          </Form>
        </motion.div>
      </div>
    </div>
  );
}
