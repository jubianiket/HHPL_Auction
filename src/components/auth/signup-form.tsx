"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";

export function SignupForm({ onToggleForm }: { onToggleForm: () => void }) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
    role: "",
  });

  const { signIn } = useAuth();
  const { toast } = useToast();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { email, password, username, role } = formData;
      
      if (!email || !password || !username || !role) {
        throw new Error('Please fill in all fields');
      }

      if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
      }

      console.log('Starting signup process...', { email, username, role });
      
      // First try to validate the role
      if (role !== 'Team Manager' && role !== 'Auctioneer' && role !== 'Admin') {
        throw new Error('Invalid role selected');
      }

      console.log('Starting signup process...', { email, username, role });
      
      // Step 1: Create the auth user first without metadata
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password
      });

      if (authError || !authData.user) {
        console.error('Auth Error:', authError);
        throw new Error(authError?.message || 'Failed to create user');
      }

      console.log('Auth user created successfully:', authData.user.id);

      // Step 2: After successful auth user creation, update the public.users table
      // Step 2: After successful auth user creation, write role into public.user_roles
      // Normalize role before writing
      const normalizedRole = role.trim().toLowerCase() === 'auctioneer' ? 'Auctioneer'
        : role.trim().toLowerCase() === 'team manager' ? 'Team Manager'
        : role.trim().toLowerCase() === 'admin' ? 'Admin'
        : 'Team Manager';

      const { data: roleData, error: roleError } = await supabase
        .from('user_roles')
        .upsert([
          {
            user_id: authData.user.id,
            role: normalizedRole,
          },
        ]);

      if (roleError) {
        console.error('Role upsert error:', roleError);
        toast({
          title: 'Partial Success',
          description: 'Account created but role assignment failed. Please contact support.',
          variant: 'destructive',
        });
      }

      // Step 3: Also upsert profile data into public.users (optional)
      const { error: profileError } = await supabase
        .from('users')
        .upsert({
          id: authData.user.id,
          email: email,
          username: username,
          updated_at: new Date().toISOString(),
        });

      if (profileError) {
        console.error('Profile Error:', profileError);
        toast({
          title: 'Partial Success',
          description: 'Account created but profile setup failed. Please contact support.',
          variant: 'destructive',
        });
      } else {
        console.log('Profile created successfully');
        toast({
          title: 'Success',
          description: 'Account created! Signing you in...',
        });
      }

  // Automatically sign in after signup and route based on returned canonical role
  const returnedRole = await signIn(email, password);
  // Prefer the returned canonical role; fallback to the upserted DB role
  const assignedRole = (returnedRole as string) || (roleData as any)?.[0]?.role || normalizedRole;
  const ar = (assignedRole || '').toString().trim().toLowerCase();
  if (ar === 'admin') router.push('/admin');
  else if (ar === 'auctioneer') router.push('/auctioneer');
  else router.push('/bidder');

    } catch (error) {
      console.error('Signup error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to create account. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Create Account</CardTitle>
        <CardDescription>
          Sign up to access the auction platform.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              required
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              required
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="role">Role</Label>
            <Select
              value={formData.role}
              onValueChange={(value) =>
                setFormData({ ...formData, role: value })
              }
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Team Manager">Team Manager</SelectItem>
                <SelectItem value="Auctioneer">Auctioneer</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
          <Button
            variant="link"
            className="w-full"
            type="button"
            onClick={onToggleForm}
          >
            Already have an account? Sign in
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}