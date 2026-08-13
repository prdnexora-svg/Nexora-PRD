export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          role: 'customer' | 'shop_owner' | 'growth_partner' | 'distributor' | 'super_admin';
          full_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          role?: 'customer' | 'shop_owner' | 'growth_partner' | 'distributor' | 'super_admin';
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          role?: 'customer' | 'shop_owner' | 'growth_partner' | 'distributor' | 'super_admin';
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      tenants: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          slug: string;
          description: string | null;
          business_type: string | null;
          address: string | null;
          city: string | null;
          latitude: number | null;
          longitude: number | null;
          starting_price: number | null;
          logo_url: string | null;
          banner_url: string | null;
          is_verified: boolean;
          is_active: boolean;
          approval_status: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          slug: string;
          description?: string | null;
          business_type?: string | null;
          address?: string | null;
          city?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          starting_price?: number | null;
          logo_url?: string | null;
          banner_url?: string | null;
          is_verified?: boolean;
          is_active?: boolean;
          approval_status?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          owner_id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          business_type?: string | null;
          address?: string | null;
          city?: string | null;
          latitude?: number | null;
          longitude?: number | null;
          starting_price?: number | null;
          logo_url?: string | null;
          banner_url?: string | null;
          is_verified?: boolean;
          is_active?: boolean;
          approval_status?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      website_templates: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          thumbnail_url: string | null;
          theme_config: Json;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          thumbnail_url?: string | null;
          theme_config?: Json;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          thumbnail_url?: string | null;
          theme_config?: Json;
        };
      };
      tenant_websites: {
        Row: {
          id: string;
          tenant_id: string;
          template_id: string | null;
          custom_domain: string | null;
          is_published: boolean;
          settings: Json;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          template_id?: string | null;
          custom_domain?: string | null;
          is_published?: boolean;
          settings?: Json;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          template_id?: string | null;
          custom_domain?: string | null;
          is_published?: boolean;
          settings?: Json;
        };
      };
      service_categories: {
        Row: {
          id: string;
          tenant_id: string;
          name: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          name: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          name?: string;
          sort_order?: number;
        };
      };
      services: {
        Row: {
          id: string;
          category_id: string;
          tenant_id: string;
          name: string;
          description: string | null;
          duration_minutes: number;
          price: number;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          category_id: string;
          tenant_id: string;
          name: string;
          description?: string | null;
          duration_minutes: number;
          price: number;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          category_id?: string;
          tenant_id?: string;
          name?: string;
          description?: string | null;
          duration_minutes?: number;
          price?: number;
          is_active?: boolean;
        };
      };
      staff: {
        Row: {
          id: string;
          tenant_id: string;
          user_id: string | null;
          name: string;
          avatar_url: string | null;
          is_active: boolean;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          user_id?: string | null;
          name: string;
          avatar_url?: string | null;
          is_active?: boolean;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          user_id?: string | null;
          name?: string;
          avatar_url?: string | null;
          is_active?: boolean;
        };
      };
      staff_services: {
        Row: {
          staff_id: string;
          service_id: string;
        };
        Insert: {
          staff_id: string;
          service_id: string;
        };
        Update: {
          staff_id?: string;
          service_id?: string;
        };
      };
      working_hours: {
        Row: {
          id: string;
          tenant_id: string | null;
          staff_id: string | null;
          day_of_week: number;
          open_time: string | null;
          close_time: string | null;
          is_closed: boolean;
        };
        Insert: {
          id?: string;
          tenant_id?: string | null;
          staff_id?: string | null;
          day_of_week: number;
          open_time?: string | null;
          close_time?: string | null;
          is_closed?: boolean;
        };
        Update: {
          id?: string;
          tenant_id?: string | null;
          staff_id?: string | null;
          day_of_week?: number;
          open_time?: string | null;
          close_time?: string | null;
          is_closed?: boolean;
        };
      };
      customers: {
        Row: {
          id: string;
          tenant_id: string;
          profile_id: string | null;
          name: string;
          phone: string | null;
          email: string | null;
          notes: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          profile_id?: string | null;
          name: string;
          phone?: string | null;
          email?: string | null;
          notes?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          profile_id?: string | null;
          name?: string;
          phone?: string | null;
          email?: string | null;
          notes?: string | null;
          created_at?: string;
        };
      };
      appointments: {
        Row: {
          id: string;
          tenant_id: string;
          customer_id: string;
          staff_id: string | null;
          service_id: string;
          start_time: string;
          end_time: string;
          status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
          total_price: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          customer_id: string;
          staff_id?: string | null;
          service_id: string;
          start_time: string;
          end_time: string;
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
          total_price: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          customer_id?: string;
          staff_id?: string | null;
          service_id?: string;
          start_time?: string;
          end_time?: string;
          status?: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
          total_price?: number;
          created_at?: string;
        };
      };
      tenant_media: {
        Row: {
          id: string;
          tenant_id: string;
          url: string;
          type: string;
          sort_order: number;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          url: string;
          type?: string;
          sort_order?: number;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          url?: string;
          type?: string;
          sort_order?: number;
        };
      };
      reviews: {
        Row: {
          id: string;
          tenant_id: string;
          appointment_id: string | null;
          customer_id: string | null;
          rating: number | null;
          comment: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          appointment_id?: string | null;
          customer_id?: string | null;
          rating?: number | null;
          comment?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          appointment_id?: string | null;
          customer_id?: string | null;
          rating?: number | null;
          comment?: string | null;
          created_at?: string;
        };
      };
      wallet_ledgers: {
        Row: {
          id: string;
          tenant_id: string;
          balance: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          balance?: number;
          updated_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          balance?: number;
          updated_at?: string;
        };
      };
      transactions: {
        Row: {
          id: string;
          tenant_id: string;
          appointment_id: string | null;
          type: 'payment' | 'refund' | 'payout' | 'commission' | 'reward';
          amount: number;
          platform_fee: number;
          net_amount: number;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          appointment_id?: string | null;
          type: 'payment' | 'refund' | 'payout' | 'commission' | 'reward';
          amount: number;
          platform_fee?: number;
          net_amount: number;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          appointment_id?: string | null;
          type?: 'payment' | 'refund' | 'payout' | 'commission' | 'reward';
          amount?: number;
          platform_fee?: number;
          net_amount?: number;
          status?: string;
          created_at?: string;
        };
      };
      settlements: {
        Row: {
          id: string;
          tenant_id: string;
          amount: number;
          status: string;
          processed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id: string;
          amount: number;
          status?: string;
          processed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string;
          amount?: number;
          status?: string;
          processed_at?: string | null;
          created_at?: string;
        };
      };
      refunds: {
        Row: {
          id: string;
          transaction_id: string;
          amount: number;
          reason: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          transaction_id: string;
          amount: number;
          reason?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          transaction_id?: string;
          amount?: number;
          reason?: string | null;
          status?: string;
          created_at?: string;
        };
      };
      reward_wallets: {
        Row: {
          id: string;
          profile_id: string;
          balance: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          balance?: number;
          updated_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          balance?: number;
          updated_at?: string;
        };
      };
      reward_transactions: {
        Row: {
          id: string;
          wallet_id: string;
          amount: number;
          type: string;
          description: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          wallet_id: string;
          amount: number;
          type: string;
          description?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          wallet_id?: string;
          amount?: number;
          type?: string;
          description?: string | null;
          created_at?: string;
        };
      };
      referral_codes: {
        Row: {
          id: string;
          profile_id: string;
          code: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          code: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          code?: string;
          created_at?: string;
        };
      };
      referrals: {
        Row: {
          id: string;
          referral_code_id: string;
          referred_profile_id: string;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          referral_code_id: string;
          referred_profile_id: string;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          referral_code_id?: string;
          referred_profile_id?: string;
          status?: string;
          created_at?: string;
        };
      };
      partners: {
        Row: {
          id: string;
          profile_id: string;
          company_name: string | null;
          status: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          company_name?: string | null;
          status?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          company_name?: string | null;
          status?: string;
        };
      };
      partner_tenant_links: {
        Row: {
          partner_id: string;
          tenant_id: string;
          linked_at: string;
        };
        Insert: {
          partner_id: string;
          tenant_id: string;
          linked_at?: string;
        };
        Update: {
          partner_id?: string;
          tenant_id?: string;
          linked_at?: string;
        };
      };
      partner_commissions: {
        Row: {
          id: string;
          partner_id: string;
          tenant_id: string;
          transaction_id: string;
          amount: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          partner_id: string;
          tenant_id: string;
          transaction_id: string;
          amount: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          partner_id?: string;
          tenant_id?: string;
          transaction_id?: string;
          amount?: number;
          created_at?: string;
        };
      };
      partner_payouts: {
        Row: {
          id: string;
          partner_id: string;
          amount: number;
          status: string;
          processed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          partner_id: string;
          amount: number;
          status?: string;
          processed_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          partner_id?: string;
          amount?: number;
          status?: string;
          processed_at?: string | null;
          created_at?: string;
        };
      };
      brand_profiles: {
        Row: {
          id: string;
          profile_id: string;
          brand_name: string;
          description: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          brand_name: string;
          description?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          brand_name?: string;
          description?: string | null;
          status?: string;
          created_at?: string;
        };
      };
      product_showcases: {
        Row: {
          id: string;
          brand_id: string;
          name: string;
          description: string | null;
          price: number | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          name: string;
          description?: string | null;
          price?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          name?: string;
          description?: string | null;
          price?: number | null;
          is_active?: boolean;
          created_at?: string;
        };
      };
      sponsored_ads: {
        Row: {
          id: string;
          brand_id: string;
          title: string;
          content: string | null;
          budget: number | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          brand_id: string;
          title: string;
          content?: string | null;
          budget?: number | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          brand_id?: string;
          title?: string;
          content?: string | null;
          budget?: number | null;
          status?: string;
          created_at?: string;
        };
      };
      leads: {
        Row: {
          id: string;
          tenant_id: string | null;
          brand_id: string | null;
          status: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          tenant_id?: string | null;
          brand_id?: string | null;
          status?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          tenant_id?: string | null;
          brand_id?: string | null;
          status?: string;
          created_at?: string;
        };
      };
      admin_actions: {
        Row: {
          id: string;
          admin_id: string;
          action: string;
          target_table: string | null;
          target_id: string | null;
          details: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          admin_id: string;
          action: string;
          target_table?: string | null;
          target_id?: string | null;
          details?: Json;
          created_at?: string;
        };
        Update: {
          id?: string;
          admin_id?: string;
          action?: string;
          target_table?: string | null;
          target_id?: string | null;
          details?: Json;
          created_at?: string;
        };
      };
      audit_logs: {
        Row: {
          id: string;
          table_name: string;
          record_id: string;
          action: string;
          old_data: Json | null;
          new_data: Json | null;
          changed_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          table_name: string;
          record_id: string;
          action: string;
          old_data?: Json | null;
          new_data?: Json | null;
          changed_by?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          table_name?: string;
          record_id?: string;
          action?: string;
          old_data?: Json | null;
          new_data?: Json | null;
          changed_by?: string | null;
          created_at?: string;
        };
      };
      notifications: {
        Row: {
          id: string;
          profile_id: string;
          title: string;
          message: string | null;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          profile_id: string;
          title: string;
          message?: string | null;
          is_read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          profile_id?: string;
          title?: string;
          message?: string | null;
          is_read?: boolean;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      create_public_booking: {
        Args: {
          p_tenant_id: string;
          p_service_id: string;
          p_staff_id: string;
          p_customer_name: string;
          p_customer_phone: string;
          p_start_time: string;
          p_end_time: string;
          p_price: number;
        };
        Returns: string;
      };
    };
    Enums: {
      user_role: 'customer' | 'shop_owner' | 'growth_partner' | 'distributor' | 'super_admin';
      appointment_status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
      transaction_type: 'payment' | 'refund' | 'payout' | 'commission' | 'reward';
    };
  };
}
