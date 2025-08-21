import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import { Send, Loader2, CheckCircle } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle, sending, success, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus("success");
    // Reset form after a few seconds
    setTimeout(() => setStatus("idle"), 5000);
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center bg-green-50 border border-green-200 text-green-800 p-8 rounded-2xl"
      >
        <CheckCircle className="w-12 h-12 mx-auto mb-4" />
        <h3 className="text-2xl font-semibold mb-2">Message envoyé !</h3>
        <p>Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="name">Votre Nom</Label>
          <Input id="name" placeholder="John Doe" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Votre Email</Label>
          <Input id="email" type="email" placeholder="john.doe@email.com" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="subject">Sujet</Label>
        <Input id="subject" placeholder="Demande de renseignements" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Votre Message</Label>
        <Textarea id="message" placeholder="Écrivez votre message ici..." rows={5} required />
      </div>
      <div>
        <Button
          type="submit"
          className="w-full bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 shadow-lg"
          disabled={status === "sending"}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Envoyer le Message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}