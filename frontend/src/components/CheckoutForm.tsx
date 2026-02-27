import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import type { CustomerInfo } from '../backend';

interface CheckoutFormProps {
  onSubmit: (info: CustomerInfo) => void;
  isLoading: boolean;
}

export default function CheckoutForm({ onSubmit, isLoading }: CheckoutFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});

  function validate(): boolean {
    const newErrors: Partial<Record<keyof CustomerInfo, string>> = {};
    if (!name.trim()) newErrors.name = 'Name is required';
    if (!email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Invalid email address';
    if (!address.trim()) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ name: name.trim(), email: email.trim(), address: address.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-card border border-border rounded-sm p-6 space-y-5">
      <h3 className="font-heading text-xl tracking-widest text-foreground">DELIVERY DETAILS</h3>

      <div className="space-y-1.5">
        <Label htmlFor="name" className="font-heading text-xs tracking-widest text-muted-foreground">
          FULL NAME *
        </Label>
        <Input
          id="name"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your full name"
          className="bg-secondary border-border focus:border-brand rounded-sm font-body"
          disabled={isLoading}
        />
        {errors.name && <p className="text-destructive text-xs font-body">{errors.name}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="email" className="font-heading text-xs tracking-widest text-muted-foreground">
          EMAIL ADDRESS *
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="bg-secondary border-border focus:border-brand rounded-sm font-body"
          disabled={isLoading}
        />
        {errors.email && <p className="text-destructive text-xs font-body">{errors.email}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="address" className="font-heading text-xs tracking-widest text-muted-foreground">
          DELIVERY ADDRESS *
        </Label>
        <Textarea
          id="address"
          value={address}
          onChange={e => setAddress(e.target.value)}
          placeholder="Enter your full delivery address"
          rows={3}
          className="bg-secondary border-border focus:border-brand rounded-sm font-body resize-none"
          disabled={isLoading}
        />
        {errors.address && <p className="text-destructive text-xs font-body">{errors.address}</p>}
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-brand hover:bg-brand-dark disabled:opacity-60 disabled:cursor-not-allowed text-background font-heading text-base tracking-widest py-4 rounded-sm shadow-brand transition-all duration-200 flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <span className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
            PLACING ORDER...
          </>
        ) : (
          'PLACE ORDER'
        )}
      </button>
    </form>
  );
}
