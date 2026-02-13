"use client";

import { useState } from "react";
import { Modal, Input, Button } from "../ui";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Request a Call">
      <form onSubmit={handleSubmit} className="space-y-4">
        <p className="text-[#6B6B6B] text-sm mb-6">
          Fill out the form below and our team will get back to you within 24 hours.
        </p>

        <div className="grid grid-cols-2 gap-4">
          <Input
            placeholder="First name"
            value={formData.firstName}
            onChange={(e) =>
              setFormData({ ...formData, firstName: e.target.value })
            }
          />
          <Input
            placeholder="Last name"
            value={formData.lastName}
            onChange={(e) =>
              setFormData({ ...formData, lastName: e.target.value })
            }
          />
        </div>

        <Input
          type="email"
          placeholder="Email address"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />

        <Input
          type="tel"
          placeholder="Phone number"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        />

        <textarea
          placeholder="Tell us briefly about your needs (optional)"
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          rows={3}
          className="w-full px-4 py-4 bg-[#F8F8F8] border border-transparent rounded-xl
                   text-[#1A1A1A] placeholder:text-[#9B9B9B] resize-none
                   focus:outline-none focus:border-[#7F1734] focus:bg-white transition-all"
        />

        <div className="flex gap-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            className="flex-1"
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" className="flex-1">
            Submit
          </Button>
        </div>
      </form>
    </Modal>
  );
}
