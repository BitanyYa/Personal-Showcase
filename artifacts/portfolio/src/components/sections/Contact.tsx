import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2 } from "lucide-react";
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
            title: "Message Sent",
            description: response.message || "Thank you for reaching out! I'll get back to you soon.",
          });
          form.reset();
        },
        onError: () => {
          toast({
            title: "Error Sending Message",
            description: "Something went wrong. Please try again later.",
            variant: "destructive",
          });
        },
      }
    );
  };

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-full h-[400px] bg-primary/10 -skew-y-3 origin-top-right -z-10 blur-3xl opacity-50" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <h2 className="text-sm font-display text-primary font-semibold tracking-widest uppercase mb-3 drop-shadow-[0_0_8px_rgba(168,85,247,0.3)]">
              Contact
            </h2>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
              Let's create something <br/> beautiful together.
            </h3>
            <p className="text-lg text-muted-foreground mb-8 font-sans font-light max-w-lg mx-auto md:mx-0">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card-3d glow-border bg-card p-8 md:p-10 rounded-3xl relative"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="font-medium text-foreground">Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Your name" 
                          className="rounded-xl bg-background border-border focus:border-primary focus:ring-primary focus:shadow-[0_0_15px_hsl(270_91%_65%/0.3)] transition-all py-6" 
                          {...field} 
                        />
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
                      <FormLabel className="font-medium text-foreground">Email</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="your.email@example.com" 
                          type="email" 
                          className="rounded-xl bg-background border-border focus:border-primary focus:ring-primary focus:shadow-[0_0_15px_hsl(270_91%_65%/0.3)] transition-all py-6" 
                          {...field} 
                        />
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
                      <FormLabel className="font-medium text-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell me about your project..." 
                          className="rounded-xl bg-background border-border focus:border-primary focus:ring-primary focus:shadow-[0_0_15px_hsl(270_91%_65%/0.3)] transition-all min-h-[160px] resize-none p-4" 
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
                  className="w-full rounded-xl py-6 text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_hsl(270_91%_65%/0.3)] hover:shadow-[0_0_25px_hsl(270_91%_65%/0.6)] transition-all group"
                  disabled={sendContactMutation.isPending}
                >
                  {sendContactMutation.isPending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Send Message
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
