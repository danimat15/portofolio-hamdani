import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { apiRequest } from "@/lib/queryClient";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Berhasil!",
        description: data.message || "Pesan berhasil dikirim!",
      });
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Terjadi kesalahan saat mengirim pesan. Silakan coba lagi.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 tech-gradient">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Mari Berkolaborasi</h2>
            <p className="text-xl text-slate-400">Punya proyek menarik? Mari diskusikan bersama!</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="card-gradient rounded-2xl p-8 border border-slate-600/20">
                <h3 className="text-2xl font-bold text-white mb-6">Hubungi Saya</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mr-4">
                      <i className="fas fa-envelope text-blue-400"></i>
                    </div>
                    <div>
                      <div className="text-slate-400 text-sm">Email</div>
                      <div className="text-white font-medium">hello@developer.com</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mr-4">
                      <i className="fas fa-phone text-green-400"></i>
                    </div>
                    <div>
                      <div className="text-slate-400 text-sm">Telepon</div>
                      <div className="text-white font-medium">+62 812 3456 7890</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center mr-4">
                      <i className="fas fa-map-marker-alt text-cyan-400"></i>
                    </div>
                    <div>
                      <div className="text-slate-400 text-sm">Lokasi</div>
                      <div className="text-white font-medium">Jakarta, Indonesia</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-all">
                  <i className="fab fa-linkedin"></i>
                </a>
                <a href="#" className="w-12 h-12 bg-slate-700/50 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-600 hover:text-white transition-all">
                  <i className="fab fa-github"></i>
                </a>
                <a href="#" className="w-12 h-12 bg-orange-500/20 rounded-full flex items-center justify-center text-orange-400 hover:bg-orange-500 hover:text-white transition-all">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 hover:bg-purple-500 hover:text-white transition-all">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="card-gradient rounded-2xl p-8 border border-slate-600/20">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white font-medium mb-2">Nama</label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="bg-slate-800/50 border-slate-600/30 text-white placeholder-slate-400 focus:border-blue-500"
                    placeholder="Nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="bg-slate-800/50 border-slate-600/30 text-white placeholder-slate-400 focus:border-blue-500"
                    placeholder="email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Subjek</label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="bg-slate-800/50 border-slate-600/30 text-white placeholder-slate-400 focus:border-blue-500"
                    placeholder="Subjek pesan"
                  />
                </div>
                <div>
                  <label className="block text-white font-medium mb-2">Pesan</label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="bg-slate-800/50 border-slate-600/30 text-white placeholder-slate-400 focus:border-blue-500 resize-none"
                    placeholder="Pesan Anda..."
                  />
                </div>
                <Button
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 font-medium transition-all"
                >
                  {contactMutation.isPending ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-paper-plane mr-2"></i>
                      Kirim Pesan
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
