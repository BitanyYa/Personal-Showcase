import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2, Terminal } from "lucide-react";
import { useSendContact } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const { toast } = useToast();
  const sendContactMutation = useSendContact();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    sendContactMutation.mutate(
      { data },
      {
        onSuccess: (response) => {
          toast({
            title: "Transmission Success",
            description: response.message || "Message received. Acknowledgment pending.",
          });
          form.reset();
        },
        onError: () => {
          toast({
            title: "Transmission Failed",
            description: "Connection error. Please try again.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <section id="contact" className="py-24 bg-muted/10 relative overflow-hidden border-t border-border">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-display text-primary uppercase tracking-wider mb-2 flex items-center gap-2">
              <Terminal size={16} /> ~/contact
            </h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
              Establish Connection
            </h3>
            <p className="text-lg text-muted-foreground mb-8 font-sans">
              Open to new opportunities and interesting projects. Execute the form to establish a secure connection.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card p-8 border border-border shadow-[0_0_20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center gap-2 mb-6 border-b border-border pb-4">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-primary/80" />
              <span className="ml-2 font-display text-xs text-muted-foreground">new_message.sh</span>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-display text-primary/80">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="user_identifier" className="rounded-none bg-background border-border focus:border-primary py-6 font-display" {...field} />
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
                      <FormLabel className="font-display text-primary/80">Email</FormLabel>
                      <FormControl>
                        <Input placeholder="user@domain.com" type="email" className="rounded-none bg-background border-border focus:border-primary py-6 font-display" {...field} />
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
                      <FormLabel className="font-display text-primary/80">Payload</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Enter message body here..." 
                          className="rounded-none bg-background border-border focus:border-primary min-h-[150px] resize-none font-display" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full rounded-none py-6 text-base font-display bg-primary text-primary-foreground hover:bg-primary/90 group"
                  disabled={sendContactMutation.isPending}
                >
                  {sendContactMutation.isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                  ) : (
                    <>
                      $ ./send.sh
                      <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
