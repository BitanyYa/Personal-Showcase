import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send, Loader2, Mail, MessageSquare, Sparkles } from "lucide-react";
import { useSendContact } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});
type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
  const { toast } = useToast();
  const sendContactMutation = useSendContact();
  const formRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);
  const x = useSpring(rawX, { stiffness: 160, damping: 22 });
  const y = useSpring(rawY, { stiffness: 160, damping: 22 });
  const scale = useSpring(1, { stiffness: 260, damping: 22 });
  const rotateX = useTransform(y, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(x, [-0.5, 0.5], ["-6deg", "6deg"]);
  const shineBackground = useTransform(
    [shineX, shineY],
    ([sx, sy]) => `radial-gradient(ellipse at ${sx}% ${sy}%, rgba(168,85,247,0.15) 0%, transparent 65%)`
  );

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!formRef.current) return;
    const rect = formRef.current.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
    shineX.set(((e.clientX - rect.left) / rect.width) * 100);
    shineY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", message: "" },
  });

  const onSubmit = (data: ContactFormValues) => {
    sendContactMutation.mutate({ data }, {
      onSuccess: (response) => {
        toast({ title: "Message Sent!", description: response.message || "I'll get back to you soon." });
        form.reset();
      },
      onError: () => {
        toast({ title: "Error", description: "Something went wrong. Please try again.", variant: "destructive" });
      },
    });
  };

  return (
    <section id="contact" className="py-28 bg-background relative overflow-hidden">
      <div className="absolute -top-40 left-1/4 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-xs font-semibold tracking-[0.3em] text-primary uppercase mb-3">Contact</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              Let's create something<br /> beautiful together.
            </h3>
            <p className="text-lg text-muted-foreground mb-10 font-light max-w-md">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            {/* Feature pills */}
            <div className="flex flex-col gap-4">
              {[
                { icon: Mail, label: "Quick response", desc: "I aim to reply within 24 hours" },
                { icon: MessageSquare, label: "Open to opportunities", desc: "Freelance, full-time & collaborations" },
                { icon: Sparkles, label: "Let's build together", desc: "From idea to production" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-[0_0_15px_hsl(270_91%_65%/0.1)]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — 3D form card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            style={{ perspective: "1000px" }}
          >
            <motion.div
              ref={formRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => { rawX.set(0); rawY.set(0); shineX.set(50); shineY.set(50); scale.set(1); }}
              onMouseEnter={() => scale.set(1.015)}
              style={{ rotateX, rotateY, scale, transformStyle: "preserve-3d" }}
              className="relative bg-card/80 backdrop-blur-md border border-white/6 rounded-3xl p-8 md:p-10 overflow-hidden"
            >
              <motion.div className="absolute inset-0 rounded-3xl pointer-events-none" style={{ background: shineBackground }} />
              <div className="absolute inset-0 rounded-3xl border border-primary/10 pointer-events-none" />

              <div style={{ transform: "translateZ(16px)", transformStyle: "preserve-3d" }}>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField control={form.control} name="name" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground/80">Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Your name" className="rounded-xl bg-background/60 border-white/10 focus:border-primary/50 focus:shadow-[0_0_15px_hsl(270_91%_65%/0.2)] transition-all py-6 text-foreground placeholder:text-muted-foreground/50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="email" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground/80">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="your.email@example.com" type="email" className="rounded-xl bg-background/60 border-white/10 focus:border-primary/50 focus:shadow-[0_0_15px_hsl(270_91%_65%/0.2)] transition-all py-6 text-foreground placeholder:text-muted-foreground/50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-medium text-foreground/80">Message</FormLabel>
                        <FormControl>
                          <Textarea placeholder="Tell me about your project..." className="rounded-xl bg-background/60 border-white/10 focus:border-primary/50 focus:shadow-[0_0_15px_hsl(270_91%_65%/0.2)] transition-all min-h-[140px] resize-none p-4 text-foreground placeholder:text-muted-foreground/50" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full rounded-xl py-6 font-medium bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_hsl(270_91%_65%/0.3)] hover:shadow-[0_0_30px_hsl(270_91%_65%/0.5)] transition-all group"
                      disabled={sendContactMutation.isPending}
                    >
                      {sendContactMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>Send Message<Send className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" /></>
                      )}
                    </Button>
                  </form>
                </Form>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
