export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      ad_earnings: {
        Row: {
          ad_order_id: string
          amount: number
          created_at: string
          id: string
          percent: number
          position_label: string
          representative_id: string
          role_snapshot: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ad_order_id: string
          amount?: number
          created_at?: string
          id?: string
          percent?: number
          position_label: string
          representative_id: string
          role_snapshot: string
          user_id: string
        }
        Update: {
          ad_order_id?: string
          amount?: number
          created_at?: string
          id?: string
          percent?: number
          position_label?: string
          representative_id?: string
          role_snapshot?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_earnings_ad_order_id_fkey"
            columns: ["ad_order_id"]
            isOneToOne: false
            referencedRelation: "ad_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_managers: {
        Row: {
          created_at: string
          granted_by: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          user_id?: string
        }
        Relationships: []
      }
      ad_network_revenue: {
        Row: {
          ad_order_id: string
          amount: number
          bonus_from_unfilled_uplines: number
          created_at: string
          id: string
          network_percent: number
        }
        ComputedFields: never
        Insert: {
          ad_order_id: string
          amount?: number
          bonus_from_unfilled_uplines?: number
          created_at?: string
          id?: string
          network_percent?: number
        }
        Update: {
          ad_order_id?: string
          amount?: number
          bonus_from_unfilled_uplines?: number
          created_at?: string
          id?: string
          network_percent?: number
        }
        Relationships: [
          {
            foreignKeyName: "ad_network_revenue_ad_order_id_fkey"
            columns: ["ad_order_id"]
            isOneToOne: false
            referencedRelation: "ad_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_orders: {
        Row: {
          ad_date: string
          ad_price: number
          advertiser_contact: string | null
          advertiser_name: string
          created_at: string
          finder_role: string
          finder_user_id: string
          id: string
          notes: string | null
          processed: boolean
          processed_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ad_date: string
          ad_price?: number
          advertiser_contact?: string | null
          advertiser_name: string
          created_at?: string
          finder_role: string
          finder_user_id: string
          id?: string
          notes?: string | null
          processed?: boolean
          processed_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          ad_date?: string
          ad_price?: number
          advertiser_contact?: string | null
          advertiser_name?: string
          created_at?: string
          finder_role?: string
          finder_user_id?: string
          id?: string
          notes?: string | null
          processed?: boolean
          processed_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_assistant_conversations: {
        Row: {
          created_at: string
          credits_used: number
          duration_ms: number
          guest_token: string | null
          id: string
          input_tokens: number
          messages: NonNullable<Json>
          output_tokens: number
          request_count: number
          source: string
          status: string
          title: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credits_used?: number
          duration_ms?: number
          guest_token?: string | null
          id?: string
          input_tokens?: number
          messages?: NonNullable<Json>
          output_tokens?: number
          request_count?: number
          source?: string
          status?: string
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          credits_used?: number
          duration_ms?: number
          guest_token?: string | null
          id?: string
          input_tokens?: number
          messages?: NonNullable<Json>
          output_tokens?: number
          request_count?: number
          source?: string
          status?: string
          title?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      ai_assistant_settings: {
        Row: {
          assistant_name: string
          greeting: string
          id: number
          instructions: string
          is_active: boolean
          knowledge_base: string
          model: string
          monthly_credit_limit: number
          quick_questions: string
          studio_url: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assistant_name?: string
          greeting?: string
          id?: number
          instructions?: string
          is_active?: boolean
          knowledge_base?: string
          model?: string
          monthly_credit_limit?: number
          quick_questions?: string
          studio_url?: string
          updated_at?: string
        }
        Update: {
          assistant_name?: string
          greeting?: string
          id?: number
          instructions?: string
          is_active?: boolean
          knowledge_base?: string
          model?: string
          monthly_credit_limit?: number
          quick_questions?: string
          studio_url?: string
          updated_at?: string
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          city: string | null
          country: string | null
          country_code: string | null
          device_type: string | null
          event_type: string
          id: string
          language: string | null
          occurred_at: string
          path: string
          ref_domain: string | null
          region: string | null
          session_id: string
          timezone: string | null
          user_id: string | null
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          country?: string | null
          country_code?: string | null
          device_type?: string | null
          event_type?: string
          id?: string
          language?: string | null
          occurred_at?: string
          path: string
          ref_domain?: string | null
          region?: string | null
          session_id: string
          timezone?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          visitor_id: string
        }
        Update: {
          city?: string | null
          country?: string | null
          country_code?: string | null
          device_type?: string | null
          event_type?: string
          id?: string
          language?: string | null
          occurred_at?: string
          path?: string
          ref_domain?: string | null
          region?: string | null
          session_id?: string
          timezone?: string | null
          user_id?: string | null
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      app_secrets: {
        Row: {
          key: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          value: string
        }
        Update: {
          key?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      asset_capital_contributions: {
        Row: {
          amount_usd: number
          created_at: string
          created_by: string | null
          id: string
          new_item_id: string | null
          new_item_name: string
          new_item_price_usd: number
          note: string | null
          old_item_name: string | null
          operation_id: string
          sale_amount_usd: number
          share_price_usd: number
          shares_issued: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount_usd: number
          created_at?: string
          created_by?: string | null
          id?: string
          new_item_id?: string | null
          new_item_name: string
          new_item_price_usd: number
          note?: string | null
          old_item_name?: string | null
          operation_id: string
          sale_amount_usd?: number
          share_price_usd: number
          shares_issued: number
          user_id: string
        }
        Update: {
          amount_usd?: number
          created_at?: string
          created_by?: string | null
          id?: string
          new_item_id?: string | null
          new_item_name?: string
          new_item_price_usd?: number
          note?: string | null
          old_item_name?: string | null
          operation_id?: string
          sale_amount_usd?: number
          share_price_usd?: number
          shares_issued?: number
          user_id?: string
        }
        Relationships: []
      }
      asset_categories: {
        Row: {
          created_at: string
          id: string
          included_in_valuation: boolean
          is_active: boolean
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          included_in_valuation?: boolean
          is_active?: boolean
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          included_in_valuation?: boolean
          is_active?: boolean
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      asset_items: {
        Row: {
          acquired_at: string | null
          category_id: string
          condition: string | null
          created_at: string
          description: string | null
          id: string
          included_in_valuation: boolean
          name: string
          quantity: number
          total_price: number | null
          unit_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          acquired_at?: string | null
          category_id: string
          condition?: string | null
          created_at?: string
          description?: string | null
          id?: string
          included_in_valuation?: boolean
          name: string
          quantity?: number
          total_price?: never
          unit_price?: number
          updated_at?: string
        }
        Update: {
          acquired_at?: string | null
          category_id?: string
          condition?: string | null
          created_at?: string
          description?: string | null
          id?: string
          included_in_valuation?: boolean
          name?: string
          quantity?: number
          total_price?: never
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "asset_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_valuation_snapshots: {
        Row: {
          calculated_share_price: number
          created_at: string
          created_by: string | null
          id: string
          label: string
          notes: string | null
          total_asset_value: number
          total_shares: number
        }
        ComputedFields: never
        Insert: {
          calculated_share_price?: number
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          notes?: string | null
          total_asset_value?: number
          total_shares?: number
        }
        Update: {
          calculated_share_price?: number
          created_at?: string
          created_by?: string | null
          id?: string
          label?: string
          notes?: string | null
          total_asset_value?: number
          total_shares?: number
        }
        Relationships: []
      }
      bmbg: {
        Row: {
          avatar_url: string | null
          created_at: string
          id: string
          name: string | null
          phone: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string | null
          phone: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          id?: string
          name?: string | null
          phone?: string
        }
        Relationships: []
      }
      calculation_snapshots: {
        Row: {
          admin_fund_12_5: number
          confirmed_orders_count: number
          created_at: string
          created_by: string | null
          custom_from: string | null
          custom_to: string | null
          id: string
          notes: string | null
          period_label: string
          period_type: string
          share_price_usd_snapshot: number | null
          shareholders_pool_20: number
          snapshot_payload: NonNullable<Json>
          specialists_pool_50: number
          title_bonus_pool_17_5: number
          total_amount: number
          total_expenses: number
          total_net_profit: number
          total_shares_snapshot: number | null
        }
        ComputedFields: never
        Insert: {
          admin_fund_12_5?: number
          confirmed_orders_count: number
          created_at?: string
          created_by?: string | null
          custom_from?: string | null
          custom_to?: string | null
          id?: string
          notes?: string | null
          period_label: string
          period_type: string
          share_price_usd_snapshot?: number | null
          shareholders_pool_20?: number
          snapshot_payload?: NonNullable<Json>
          specialists_pool_50?: number
          title_bonus_pool_17_5?: number
          total_amount?: number
          total_expenses?: number
          total_net_profit?: number
          total_shares_snapshot?: number | null
        }
        Update: {
          admin_fund_12_5?: number
          confirmed_orders_count?: number
          created_at?: string
          created_by?: string | null
          custom_from?: string | null
          custom_to?: string | null
          id?: string
          notes?: string | null
          period_label?: string
          period_type?: string
          share_price_usd_snapshot?: number | null
          shareholders_pool_20?: number
          snapshot_payload?: NonNullable<Json>
          specialists_pool_50?: number
          title_bonus_pool_17_5?: number
          total_amount?: number
          total_expenses?: number
          total_net_profit?: number
          total_shares_snapshot?: number | null
        }
        Relationships: []
      }
      campaign_candidates: {
        Row: {
          ballot_number: number | null
          campaign_id: string
          created_at: string
          id: string
          is_ours: boolean
          name: string
          organization_id: string
          party: string | null
        }
        ComputedFields: never
        Insert: {
          ballot_number?: number | null
          campaign_id: string
          created_at?: string
          id?: string
          is_ours?: boolean
          name: string
          organization_id: string
          party?: string | null
        }
        Update: {
          ballot_number?: number | null
          campaign_id?: string
          created_at?: string
          id?: string
          is_ours?: boolean
          name?: string
          organization_id?: string
          party?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_candidates_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "election_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_candidates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_tents: {
        Row: {
          address: string
          campaign_id: string
          created_at: string
          created_by: string | null
          hq_id: string
          id: string
          notes: string | null
          organization_id: string
          phone: string | null
          responsible_name: string | null
          schedule: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address: string
          campaign_id: string
          created_at?: string
          created_by?: string | null
          hq_id: string
          id?: string
          notes?: string | null
          organization_id: string
          phone?: string | null
          responsible_name?: string | null
          schedule?: string | null
          updated_at?: string
        }
        Update: {
          address?: string
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          hq_id?: string
          id?: string
          notes?: string | null
          organization_id?: string
          phone?: string | null
          responsible_name?: string | null
          schedule?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_tents_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "election_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_tents_hq_id_fkey"
            columns: ["hq_id"]
            isOneToOne: false
            referencedRelation: "party_hqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_tents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_trainees: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string | null
          full_name: string | null
          id: string
          organization_id: string
          precinct_id: string | null
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string | null
          full_name?: string | null
          id?: string
          organization_id: string
          precinct_id?: string | null
          role: string
          user_id: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          full_name?: string | null
          id?: string
          organization_id?: string
          precinct_id?: string | null
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "campaign_trainees_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "election_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_trainees_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "campaign_trainees_precinct_id_fkey"
            columns: ["precinct_id"]
            isOneToOne: false
            referencedRelation: "precincts"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          color: string
          created_at: string
          icon: string
          id: string
          is_visible: boolean
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          icon?: string
          id: string
          is_visible?: boolean
          name: string
          sort_order?: number
        }
        Update: {
          color?: string
          created_at?: string
          icon?: string
          id?: string
          is_visible?: boolean
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      certificate_purchase_requests: {
        Row: {
          admin_note: string | null
          amount_uah: number
          approved_at: string | null
          approved_by: string | null
          buyer_id: string
          buyer_note: string | null
          certificate_id: string | null
          created_at: string
          discount_percent: number
          id: string
          is_gift: boolean
          recipient_id: string | null
          recipient_phone: string | null
          status: string
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount_uah: number
          approved_at?: string | null
          approved_by?: string | null
          buyer_id: string
          buyer_note?: string | null
          certificate_id?: string | null
          created_at?: string
          discount_percent: number
          id?: string
          is_gift?: boolean
          recipient_id?: string | null
          recipient_phone?: string | null
          status?: string
          tier: string
          updated_at?: string
        }
        Update: {
          admin_note?: string | null
          amount_uah?: number
          approved_at?: string | null
          approved_by?: string | null
          buyer_id?: string
          buyer_note?: string | null
          certificate_id?: string | null
          created_at?: string
          discount_percent?: number
          id?: string
          is_gift?: boolean
          recipient_id?: string | null
          recipient_phone?: string | null
          status?: string
          tier?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "certificate_purchase_requests_certificate_id_fkey"
            columns: ["certificate_id"]
            isOneToOne: false
            referencedRelation: "user_certificates"
            referencedColumns: ["id"]
          },
        ]
      }
      client_events: {
        Row: {
          client_user_id: string
          created_at: string
          created_by: string | null
          event_date: string
          event_type: string
          greeting_enabled: boolean
          id: string
          notes: string | null
          prep_days: number
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_user_id: string
          created_at?: string
          created_by?: string | null
          event_date: string
          event_type?: string
          greeting_enabled?: boolean
          id?: string
          notes?: string | null
          prep_days?: number
          title?: string | null
          updated_at?: string
        }
        Update: {
          client_user_id?: string
          created_at?: string
          created_by?: string | null
          event_date?: string
          event_type?: string
          greeting_enabled?: boolean
          id?: string
          notes?: string | null
          prep_days?: number
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      client_greeting_log: {
        Row: {
          client_event_id: string
          created_at: string
          id: string
          kind: string
          notify_year: number
        }
        ComputedFields: never
        Insert: {
          client_event_id: string
          created_at?: string
          id?: string
          kind: string
          notify_year: number
        }
        Update: {
          client_event_id?: string
          created_at?: string
          id?: string
          kind?: string
          notify_year?: number
        }
        Relationships: [
          {
            foreignKeyName: "client_greeting_log_client_event_id_fkey"
            columns: ["client_event_id"]
            isOneToOne: false
            referencedRelation: "client_events"
            referencedColumns: ["id"]
          },
        ]
      }
      client_profiles: {
        Row: {
          city: string | null
          client_type: string
          contact_phone: string | null
          created_at: string
          created_by: string | null
          display_name: string | null
          id: string
          is_active: boolean
          notes: string | null
          partner_name: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          city?: string | null
          client_type?: string
          contact_phone?: string | null
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          id?: string
          is_active?: boolean
          notes?: string | null
          partner_name?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          city?: string | null
          client_type?: string
          contact_phone?: string | null
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          id?: string
          is_active?: boolean
          notes?: string | null
          partner_name?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      comment_likes: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comment_likes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          content: string
          created_at: string | null
          id: string
          image_url: string | null
          likes_count: number
          parent_id: string | null
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          likes_count?: number
          parent_id?: string | null
          post_id: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          id?: string
          image_url?: string | null
          likes_count?: number
          parent_id?: string | null
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      company_settings: {
        Row: {
          id: string
          share_price_usd: number
          total_shares: number
          unallocated_funds: number
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          share_price_usd?: number
          total_shares?: number
          unallocated_funds?: number
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          id?: string
          share_price_usd?: number
          total_shares?: number
          unallocated_funds?: number
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      conversation_members: {
        Row: {
          conversation_id: string
          id: string
          is_archived: boolean
          is_muted: boolean
          joined_at: string
          last_read_at: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          id?: string
          is_archived?: boolean
          is_muted?: boolean
          joined_at?: string
          last_read_at?: string
          role?: string
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          is_archived?: boolean
          is_muted?: boolean
          joined_at?: string
          last_read_at?: string
          role?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_members_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          avatar_url: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          last_message_at: string
          title: string | null
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          last_message_at?: string
          title?: string | null
          type: string
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          last_message_at?: string
          title?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      device_tokens: {
        Row: {
          id: string
          platform: string | null
          token: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          platform?: string | null
          token: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          id?: string
          platform?: string | null
          token?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      election_campaigns: {
        Row: {
          created_at: string
          created_by: string | null
          election_date: string | null
          election_type: string
          id: string
          is_test: boolean
          local_kind: string | null
          mode: string
          name: string
          notes: string | null
          organization_id: string
          precinct_ids: string[] | null
          round: number
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          election_date?: string | null
          election_type: string
          id?: string
          is_test?: boolean
          local_kind?: string | null
          mode?: string
          name: string
          notes?: string | null
          organization_id: string
          precinct_ids?: string[] | null
          round?: number
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          election_date?: string | null
          election_type?: string
          id?: string
          is_test?: boolean
          local_kind?: string | null
          mode?: string
          name?: string
          notes?: string | null
          organization_id?: string
          precinct_ids?: string[] | null
          round?: number
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "election_campaigns_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      election_day_reports: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string
          handled_by: string | null
          id: string
          incident_status: string
          kind: string
          legal_notes: string | null
          notes: string | null
          organization_id: string
          photos: NonNullable<Json>
          precinct_id: string
          quorum: boolean | null
          slot: string | null
          voted: number | null
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string
          handled_by?: string | null
          id?: string
          incident_status?: string
          kind: string
          legal_notes?: string | null
          notes?: string | null
          organization_id: string
          photos?: NonNullable<Json>
          precinct_id: string
          quorum?: boolean | null
          slot?: string | null
          voted?: number | null
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string
          handled_by?: string | null
          id?: string
          incident_status?: string
          kind?: string
          legal_notes?: string | null
          notes?: string | null
          organization_id?: string
          photos?: NonNullable<Json>
          precinct_id?: string
          quorum?: boolean | null
          slot?: string | null
          voted?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "election_day_reports_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "election_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "election_day_reports_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "election_day_reports_precinct_id_fkey"
            columns: ["precinct_id"]
            isOneToOne: false
            referencedRelation: "precincts"
            referencedColumns: ["id"]
          },
        ]
      }
      feed_ads: {
        Row: {
          advertiser_name: string
          author_id: string
          clicks_count: number
          created_at: string
          cta_text: string
          cta_url: string
          description: string
          end_date: string
          id: string
          media_url: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          start_date: string
          status: string
          target_views: number | null
          title: string
          updated_at: string
          views_count: number
        }
        ComputedFields: never
        Insert: {
          advertiser_name: string
          author_id?: string
          clicks_count?: number
          created_at?: string
          cta_text?: string
          cta_url: string
          description?: string
          end_date?: string
          id?: string
          media_url?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string
          status?: string
          target_views?: number | null
          title: string
          updated_at?: string
          views_count?: number
        }
        Update: {
          advertiser_name?: string
          author_id?: string
          clicks_count?: number
          created_at?: string
          cta_text?: string
          cta_url?: string
          description?: string
          end_date?: string
          id?: string
          media_url?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          start_date?: string
          status?: string
          target_views?: number | null
          title?: string
          updated_at?: string
          views_count?: number
        }
        Relationships: []
      }
      financial_audit_log: {
        Row: {
          created_at: string
          id: string
          net_profit: number
          order_id: string
          representatives_total: number
          shareholders_total: number
          unallocated_added: number
          unallocated_used: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          net_profit?: number
          order_id: string
          representatives_total?: number
          shareholders_total?: number
          unallocated_added?: number
          unallocated_used?: number
        }
        Update: {
          created_at?: string
          id?: string
          net_profit?: number
          order_id?: string
          representatives_total?: number
          shareholders_total?: number
          unallocated_added?: number
          unallocated_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "financial_audit_log_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "specialist_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      friend_birthday_notifications: {
        Row: {
          birthday_user_id: string
          created_at: string
          id: string
          notify_year: number
          recipient_id: string
        }
        ComputedFields: never
        Insert: {
          birthday_user_id: string
          created_at?: string
          id?: string
          notify_year: number
          recipient_id: string
        }
        Update: {
          birthday_user_id?: string
          created_at?: string
          id?: string
          notify_year?: number
          recipient_id?: string
        }
        Relationships: []
      }
      friend_list_members: {
        Row: {
          created_at: string
          friend_id: string
          id: string
          list_id: string
          owner_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          friend_id: string
          id?: string
          list_id: string
          owner_id: string
        }
        Update: {
          created_at?: string
          friend_id?: string
          id?: string
          list_id?: string
          owner_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "friend_list_members_list_id_fkey"
            columns: ["list_id"]
            isOneToOne: false
            referencedRelation: "friend_lists"
            referencedColumns: ["id"]
          },
        ]
      }
      friend_lists: {
        Row: {
          created_at: string
          id: string
          name: string
          owner_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          owner_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          owner_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      friend_requests: {
        Row: {
          created_at: string | null
          id: string
          receiver_id: string
          sender_id: string
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          receiver_id: string
          sender_id: string
          status?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          receiver_id?: string
          sender_id?: string
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_friend_requests_receiver"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_friend_requests_sender"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      group_invites: {
        Row: {
          created_at: string
          group_id: string
          id: string
          invitee_id: string
          inviter_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          invitee_id: string
          inviter_id: string
          status?: string
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          invitee_id?: string
          inviter_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_invites_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_members: {
        Row: {
          created_at: string
          group_id: string
          id: string
          role: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          role?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          role?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      group_views: {
        Row: {
          created_at: string
          group_id: string
          id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          group_id: string
          id?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          group_id?: string
          id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "group_views_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
        ]
      }
      groups: {
        Row: {
          avatar_url: string | null
          cover_url: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          name: string
          post_policy: string
          privacy: string
          slug: string
          song_orders_enabled: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          cover_url?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          name: string
          post_policy?: string
          privacy?: string
          slug: string
          song_orders_enabled?: boolean
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          cover_url?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          name?: string
          post_policy?: string
          privacy?: string
          slug?: string
          song_orders_enabled?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      hq_managers: {
        Row: {
          created_at: string
          granted_by: string | null
          hq_id: string
          id: string
          organization_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          hq_id: string
          id?: string
          organization_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          hq_id?: string
          id?: string
          organization_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "hq_managers_hq_id_fkey"
            columns: ["hq_id"]
            isOneToOne: false
            referencedRelation: "party_hqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hq_managers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      hq_members: {
        Row: {
          created_at: string
          full_name: string
          hq_id: string
          id: string
          is_agitator: boolean
          notes: string | null
          organization_id: string
          party_member_id: string | null
          phone: string | null
          position: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          hq_id: string
          id?: string
          is_agitator?: boolean
          notes?: string | null
          organization_id: string
          party_member_id?: string | null
          phone?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          full_name?: string
          hq_id?: string
          id?: string
          is_agitator?: boolean
          notes?: string | null
          organization_id?: string
          party_member_id?: string | null
          phone?: string | null
          position?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "hq_members_hq_id_fkey"
            columns: ["hq_id"]
            isOneToOne: false
            referencedRelation: "party_hqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hq_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hq_members_party_member_id_fkey"
            columns: ["party_member_id"]
            isOneToOne: false
            referencedRelation: "party_members"
            referencedColumns: ["id"]
          },
        ]
      }
      hq_structure_templates: {
        Row: {
          created_at: string
          id: string
          level: Database["public"]["Enums"]["hq_level"]
          organization_id: string
          positions: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          level: Database["public"]["Enums"]["hq_level"]
          organization_id: string
          positions?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: Database["public"]["Enums"]["hq_level"]
          organization_id?: string
          positions?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "hq_structure_templates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      market: {
        Row: {
          buyer_id: string | null
          created_at: string | null
          id: string
          notes: string | null
          price_per_share: number
          quantity: number
          remaining_qty: number
          seller_id: string | null
          status: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          buyer_id?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          price_per_share: number
          quantity: number
          remaining_qty: number
          seller_id?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Update: {
          buyer_id?: string | null
          created_at?: string | null
          id?: string
          notes?: string | null
          price_per_share?: number
          quantity?: number
          remaining_qty?: number
          seller_id?: string | null
          status?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "market_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "market_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_categories: {
        Row: {
          created_at: string
          icon: string
          id: string
          is_visible: boolean
          label: string
          parent_id: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id: string
          is_visible?: boolean
          label: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          is_visible?: boolean
          label?: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_categories_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "marketplace_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_favorites: {
        Row: {
          created_at: string
          id: string
          listing_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          listing_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          listing_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_favorites_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "marketplace_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_listing_images: {
        Row: {
          created_at: string
          id: string
          image_url: string
          is_cover: boolean
          listing_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          image_url: string
          is_cover?: boolean
          listing_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          image_url?: string
          is_cover?: boolean
          listing_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_listing_images_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "marketplace_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_listings: {
        Row: {
          category_id: string
          city: string | null
          condition: string
          contact_method: string | null
          contact_phone: string | null
          cover_image_url: string | null
          created_at: string
          currency: string
          deal_type: string
          description: string | null
          id: string
          is_negotiable: boolean
          is_vip_boost: boolean
          price: number
          status: string
          title: string
          updated_at: string
          user_id: string
          video_url: string | null
          views_count: number
        }
        ComputedFields: never
        Insert: {
          category_id: string
          city?: string | null
          condition?: string
          contact_method?: string | null
          contact_phone?: string | null
          cover_image_url?: string | null
          created_at?: string
          currency?: string
          deal_type?: string
          description?: string | null
          id?: string
          is_negotiable?: boolean
          is_vip_boost?: boolean
          price?: number
          status?: string
          title: string
          updated_at?: string
          user_id: string
          video_url?: string | null
          views_count?: number
        }
        Update: {
          category_id?: string
          city?: string | null
          condition?: string
          contact_method?: string | null
          contact_phone?: string | null
          cover_image_url?: string | null
          created_at?: string
          currency?: string
          deal_type?: string
          description?: string | null
          id?: string
          is_negotiable?: boolean
          is_vip_boost?: boolean
          price?: number
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          video_url?: string | null
          views_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_listings_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "marketplace_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_reservations: {
        Row: {
          buyer_id: string
          buyer_note: string | null
          created_at: string
          id: string
          listing_id: string
          seller_id: string
          seller_note: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          buyer_note?: string | null
          created_at?: string
          id?: string
          listing_id: string
          seller_id: string
          seller_note?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          buyer_id?: string
          buyer_note?: string | null
          created_at?: string
          id?: string
          listing_id?: string
          seller_id?: string
          seller_note?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_reservations_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "marketplace_listings"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reactions: {
        Row: {
          created_at: string
          id: string
          message_id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          message_id: string
          reaction_type: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          attachment_type: string | null
          attachment_url: string | null
          content: string
          conversation_id: string | null
          created_at: string | null
          edited_at: string | null
          id: string
          is_edited: boolean | null
          read: boolean | null
          receiver_id: string | null
          sender_id: string
          system_event: Json | null
        }
        ComputedFields: never
        Insert: {
          attachment_type?: string | null
          attachment_url?: string | null
          content: string
          conversation_id?: string | null
          created_at?: string | null
          edited_at?: string | null
          id?: string
          is_edited?: boolean | null
          read?: boolean | null
          receiver_id?: string | null
          sender_id: string
          system_event?: Json | null
        }
        Update: {
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string
          conversation_id?: string | null
          created_at?: string | null
          edited_at?: string | null
          id?: string
          is_edited?: boolean | null
          read?: boolean | null
          receiver_id?: string | null
          sender_id?: string
          system_event?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      moderation_actions: {
        Row: {
          action_type: string
          comment_id: string | null
          created_at: string
          id: string
          moderator_id: string
          post_id: string | null
          reason: string
          target_user_id: string
        }
        ComputedFields: never
        Insert: {
          action_type?: string
          comment_id?: string | null
          created_at?: string
          id?: string
          moderator_id: string
          post_id?: string | null
          reason: string
          target_user_id: string
        }
        Update: {
          action_type?: string
          comment_id?: string | null
          created_at?: string
          id?: string
          moderator_id?: string
          post_id?: string | null
          reason?: string
          target_user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "moderation_actions_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "moderation_actions_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string | null
          id: string
          is_read: boolean | null
          link: string | null
          message: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          link?: string | null
          message: string
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_read?: boolean | null
          link?: string | null
          message?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          role: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          role?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          role?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          flag_position: number
          flag_url: string | null
          id: string
          logo_url: string | null
          name: string
          type: Database["public"]["Enums"]["org_type"]
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          flag_position?: number
          flag_url?: string | null
          id?: string
          logo_url?: string | null
          name: string
          type?: Database["public"]["Enums"]["org_type"]
          updated_at?: string
          website?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          flag_position?: number
          flag_url?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          type?: Database["public"]["Enums"]["org_type"]
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      party_access: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          note: string | null
          organization_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          note?: string | null
          organization_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          note?: string | null
          organization_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_access_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      party_chats: {
        Row: {
          conversation_id: string
          created_at: string
          hq_id: string | null
          id: string
          kind: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          hq_id?: string | null
          id?: string
          kind: string
          organization_id: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          hq_id?: string | null
          id?: string
          kind?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_chats_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "party_chats_hq_id_fkey"
            columns: ["hq_id"]
            isOneToOne: false
            referencedRelation: "party_hqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "party_chats_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      party_hqs: {
        Row: {
          address: string | null
          created_at: string
          id: string
          is_test: boolean
          kind: string
          level: Database["public"]["Enums"]["hq_level"]
          name: string
          notes: string | null
          organization_id: string
          parent_id: string | null
          phone: string | null
          quota_commission: number
          quota_media: number
          quota_observers: number
          region: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          id?: string
          is_test?: boolean
          kind?: string
          level: Database["public"]["Enums"]["hq_level"]
          name: string
          notes?: string | null
          organization_id: string
          parent_id?: string | null
          phone?: string | null
          quota_commission?: number
          quota_media?: number
          quota_observers?: number
          region?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          id?: string
          is_test?: boolean
          kind?: string
          level?: Database["public"]["Enums"]["hq_level"]
          name?: string
          notes?: string | null
          organization_id?: string
          parent_id?: string | null
          phone?: string | null
          quota_commission?: number
          quota_media?: number
          quota_observers?: number
          region?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_hqs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "party_hqs_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "party_hqs"
            referencedColumns: ["id"]
          },
        ]
      }
      party_members: {
        Row: {
          card_number: string | null
          created_at: string
          created_by: string | null
          email: string | null
          full_name: string
          id: string
          joined_date: string | null
          notes: string | null
          organization_id: string
          phone: string | null
          position: string | null
          status: string
          unit_name: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          card_number?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name: string
          id?: string
          joined_date?: string | null
          notes?: string | null
          organization_id: string
          phone?: string | null
          position?: string | null
          status?: string
          unit_name?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          card_number?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name?: string
          id?: string
          joined_date?: string | null
          notes?: string | null
          organization_id?: string
          phone?: string | null
          position?: string | null
          status?: string
          unit_name?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "party_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      party_unit_officers: {
        Row: {
          body: string
          created_at: string
          decision: string | null
          full_name: string
          id: string
          organization_id: string
          party_member_id: string | null
          phone: string | null
          term_end: string | null
          term_start: string | null
          unit_name: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          decision?: string | null
          full_name: string
          id?: string
          organization_id: string
          party_member_id?: string | null
          phone?: string | null
          term_end?: string | null
          term_start?: string | null
          unit_name: string
        }
        Update: {
          body?: string
          created_at?: string
          decision?: string | null
          full_name?: string
          id?: string
          organization_id?: string
          party_member_id?: string | null
          phone?: string | null
          term_end?: string | null
          term_start?: string | null
          unit_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "party_unit_officers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "party_unit_officers_party_member_id_fkey"
            columns: ["party_member_id"]
            isOneToOne: false
            referencedRelation: "party_members"
            referencedColumns: ["id"]
          },
        ]
      }
      poll_options: {
        Row: {
          id: string
          poll_id: string
          position: number
          text: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          poll_id: string
          position?: number
          text: string
        }
        Update: {
          id?: string
          poll_id?: string
          position?: number
          text?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_options_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      poll_votes: {
        Row: {
          created_at: string
          id: string
          option_id: string
          poll_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          option_id: string
          poll_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          option_id?: string
          poll_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "poll_votes_option_id_fkey"
            columns: ["option_id"]
            isOneToOne: false
            referencedRelation: "poll_options"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "poll_votes_poll_id_fkey"
            columns: ["poll_id"]
            isOneToOne: false
            referencedRelation: "polls"
            referencedColumns: ["id"]
          },
        ]
      }
      polls: {
        Row: {
          allow_multiple: boolean
          closes_at: string | null
          conversation_id: string | null
          created_at: string
          created_by: string
          id: string
          is_anonymous: boolean
          message_id: string | null
          post_id: string | null
          question: string
        }
        ComputedFields: never
        Insert: {
          allow_multiple?: boolean
          closes_at?: string | null
          conversation_id?: string | null
          created_at?: string
          created_by: string
          id?: string
          is_anonymous?: boolean
          message_id?: string | null
          post_id?: string | null
          question: string
        }
        Update: {
          allow_multiple?: boolean
          closes_at?: string | null
          conversation_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          is_anonymous?: boolean
          message_id?: string | null
          post_id?: string | null
          question?: string
        }
        Relationships: [
          {
            foreignKeyName: "polls_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "polls_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          id: string
          media_display_url: string | null
          media_preview_url: string | null
          media_type: string
          media_url: string
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          media_display_url?: string | null
          media_preview_url?: string | null
          media_type: string
          media_url: string
          title: string
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          id?: string
          media_display_url?: string | null
          media_preview_url?: string | null
          media_type?: string
          media_url?: string
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "portfolio_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      portfolio_categories: {
        Row: {
          created_at: string
          icon: string
          id: string
          is_system: boolean
          is_visible: boolean
          label: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          icon?: string
          id: string
          is_system?: boolean
          is_visible?: boolean
          label: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          icon?: string
          id?: string
          is_system?: boolean
          is_visible?: boolean
          label?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      post_likes: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          reaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          post_id: string
          reaction_type?: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          post_id?: string
          reaction_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_likes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_likes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      post_plays: {
        Row: {
          created_at: string
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_plays_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
        ]
      }
      post_shares: {
        Row: {
          created_at: string | null
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_shares_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "post_shares_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          category: string | null
          comments_count: number
          content: string | null
          created_at: string | null
          group_id: string | null
          id: string
          likes_count: number
          media_url: string | null
          media_urls: string[]
          play_count: number
          poll_id: string | null
          posted_as_group: boolean
          target_user_id: string | null
          user_id: string | null
          video_orientation: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          comments_count?: number
          content?: string | null
          created_at?: string | null
          group_id?: string | null
          id?: string
          likes_count?: number
          media_url?: string | null
          media_urls?: string[]
          play_count?: number
          poll_id?: string | null
          posted_as_group?: boolean
          target_user_id?: string | null
          user_id?: string | null
          video_orientation?: string | null
        }
        Update: {
          category?: string | null
          comments_count?: number
          content?: string | null
          created_at?: string | null
          group_id?: string | null
          id?: string
          likes_count?: number
          media_url?: string | null
          media_urls?: string[]
          play_count?: number
          poll_id?: string | null
          posted_as_group?: boolean
          target_user_id?: string | null
          user_id?: string | null
          video_orientation?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "posts_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      precinct_members: {
        Row: {
          created_at: string
          full_name: string
          id: string
          organization_id: string
          phone: string | null
          position: string | null
          precinct_id: string
          role: Database["public"]["Enums"]["precinct_role"]
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          organization_id: string
          phone?: string | null
          position?: string | null
          precinct_id: string
          role?: Database["public"]["Enums"]["precinct_role"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          organization_id?: string
          phone?: string | null
          position?: string | null
          precinct_id?: string
          role?: Database["public"]["Enums"]["precinct_role"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "precinct_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precinct_members_precinct_id_fkey"
            columns: ["precinct_id"]
            isOneToOne: false
            referencedRelation: "precincts"
            referencedColumns: ["id"]
          },
        ]
      }
      precinct_protocols: {
        Row: {
          ballots_issued: number
          campaign_id: string
          created_at: string
          id: string
          invalid_ballots: number
          notes: string | null
          organization_id: string
          photos: NonNullable<Json>
          precinct_id: string
          status: string
          submitted_by: string | null
          updated_at: string
          voters_on_list: number
        }
        ComputedFields: never
        Insert: {
          ballots_issued?: number
          campaign_id: string
          created_at?: string
          id?: string
          invalid_ballots?: number
          notes?: string | null
          organization_id: string
          photos?: NonNullable<Json>
          precinct_id: string
          status?: string
          submitted_by?: string | null
          updated_at?: string
          voters_on_list?: number
        }
        Update: {
          ballots_issued?: number
          campaign_id?: string
          created_at?: string
          id?: string
          invalid_ballots?: number
          notes?: string | null
          organization_id?: string
          photos?: NonNullable<Json>
          precinct_id?: string
          status?: string
          submitted_by?: string | null
          updated_at?: string
          voters_on_list?: number
        }
        Relationships: [
          {
            foreignKeyName: "precinct_protocols_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "election_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precinct_protocols_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precinct_protocols_precinct_id_fkey"
            columns: ["precinct_id"]
            isOneToOne: false
            referencedRelation: "precincts"
            referencedColumns: ["id"]
          },
        ]
      }
      precincts: {
        Row: {
          address: string | null
          created_at: string
          hq_id: string
          id: string
          name: string | null
          notes: string | null
          number: string
          organization_id: string
          updated_at: string
          voters_count: number
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          hq_id: string
          id?: string
          name?: string | null
          notes?: string | null
          number: string
          organization_id: string
          updated_at?: string
          voters_count?: number
        }
        Update: {
          address?: string | null
          created_at?: string
          hq_id?: string
          id?: string
          name?: string | null
          notes?: string | null
          number?: string
          organization_id?: string
          updated_at?: string
          voters_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "precincts_hq_id_fkey"
            columns: ["hq_id"]
            isOneToOne: false
            referencedRelation: "party_hqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "precincts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      protocol_votes: {
        Row: {
          candidate_id: string
          id: string
          protocol_id: string
          votes: number
        }
        ComputedFields: never
        Insert: {
          candidate_id: string
          id?: string
          protocol_id: string
          votes?: number
        }
        Update: {
          candidate_id?: string
          id?: string
          protocol_id?: string
          votes?: number
        }
        Relationships: [
          {
            foreignKeyName: "protocol_votes_candidate_id_fkey"
            columns: ["candidate_id"]
            isOneToOne: false
            referencedRelation: "campaign_candidates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "protocol_votes_protocol_id_fkey"
            columns: ["protocol_id"]
            isOneToOne: false
            referencedRelation: "precinct_protocols"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string | null
          endpoint: string
          id: string
          p256dh: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string | null
          endpoint: string
          id?: string
          p256dh: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string | null
          endpoint?: string
          id?: string
          p256dh?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      representative_earnings: {
        Row: {
          amount: number
          created_at: string
          id: string
          order_id: string
          percent: number
          representative_id: string
          role_snapshot: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          id?: string
          order_id: string
          percent?: number
          representative_id: string
          role_snapshot: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          order_id?: string
          percent?: number
          representative_id?: string
          role_snapshot?: string
        }
        Relationships: [
          {
            foreignKeyName: "representative_earnings_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "specialist_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_earnings_representative_id_fkey"
            columns: ["representative_id"]
            isOneToOne: false
            referencedRelation: "representatives"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_invites: {
        Row: {
          created_at: string
          id: string
          invited_user_id: string
          inviter_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          invited_user_id: string
          inviter_id: string
          status?: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_user_id?: string
          inviter_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "representative_invites_invited_user_id_fkey"
            columns: ["invited_user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_invites_inviter_id_fkey"
            columns: ["inviter_id"]
            isOneToOne: false
            referencedRelation: "representatives"
            referencedColumns: ["id"]
          },
        ]
      }
      representative_payouts: {
        Row: {
          admin_notes: string | null
          amount: number
          confirmed_at: string | null
          created_at: string
          id: string
          notes: string | null
          order_ids: string[]
          paid_at: string | null
          paid_by: string | null
          percent_at_calculation: number
          representative_id: string
          role_at_calculation: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_ids?: string[]
          paid_at?: string | null
          paid_by?: string | null
          percent_at_calculation?: number
          representative_id: string
          role_at_calculation?: string | null
          status?: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_ids?: string[]
          paid_at?: string | null
          paid_by?: string | null
          percent_at_calculation?: number
          representative_id?: string
          role_at_calculation?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "representative_payouts_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representative_payouts_representative_id_fkey"
            columns: ["representative_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      representatives: {
        Row: {
          created_at: string
          id: string
          parent_id: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          parent_id?: string | null
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          parent_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "representatives_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "representatives"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "representatives_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      service_packages: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          price: number
          service_id: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          price?: number
          service_id: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          price?: number
          service_id?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_packages_service_id_fkey"
            columns: ["service_id"]
            isOneToOne: false
            referencedRelation: "services"
            referencedColumns: ["id"]
          },
        ]
      }
      services: {
        Row: {
          category_id: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          category_id: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          category_id?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "services_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      share_transfer_log: {
        Row: {
          confirmed_by: string | null
          created_at: string
          from_user_id: string
          id: string
          listing_id: string | null
          note: string | null
          price_per_share_usd: number
          shares_qty: number
          to_user_id: string
          total_amount_usd: number
          transaction_id: string | null
        }
        ComputedFields: never
        Insert: {
          confirmed_by?: string | null
          created_at?: string
          from_user_id: string
          id?: string
          listing_id?: string | null
          note?: string | null
          price_per_share_usd?: number
          shares_qty: number
          to_user_id: string
          total_amount_usd?: number
          transaction_id?: string | null
        }
        Update: {
          confirmed_by?: string | null
          created_at?: string
          from_user_id?: string
          id?: string
          listing_id?: string | null
          note?: string | null
          price_per_share_usd?: number
          shares_qty?: number
          to_user_id?: string
          total_amount_usd?: number
          transaction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "share_transfer_log_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "market"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "share_transfer_log_transaction_id_fkey"
            columns: ["transaction_id"]
            isOneToOne: false
            referencedRelation: "transactions"
            referencedColumns: ["id"]
          },
        ]
      }
      shareholder_payouts: {
        Row: {
          admin_notes: string | null
          amount: number
          base_income: number
          confirmed_at: string | null
          created_at: string
          id: string
          notes: string | null
          order_ids: string[]
          paid_at: string | null
          paid_by: string | null
          reminder_sent_at: string | null
          share_percent_at_calculation: number
          shareholder_id: string
          shares_at_calculation: number
          status: string
          title_at_calculation: string | null
          title_bonus: number
          total_shares_snapshot: number
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount?: number
          base_income?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_ids?: string[]
          paid_at?: string | null
          paid_by?: string | null
          reminder_sent_at?: string | null
          share_percent_at_calculation?: number
          shareholder_id: string
          shares_at_calculation?: number
          status?: string
          title_at_calculation?: string | null
          title_bonus?: number
          total_shares_snapshot?: number
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          base_income?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_ids?: string[]
          paid_at?: string | null
          paid_by?: string | null
          reminder_sent_at?: string | null
          share_percent_at_calculation?: number
          shareholder_id?: string
          shares_at_calculation?: number
          status?: string
          title_at_calculation?: string | null
          title_bonus?: number
          total_shares_snapshot?: number
        }
        Relationships: [
          {
            foreignKeyName: "shareholder_payouts_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shareholder_payouts_shareholder_id_fkey"
            columns: ["shareholder_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      shares: {
        Row: {
          created_at: string | null
          id: string
          quantity: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          quantity: number
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          quantity?: number
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "shares_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          created_at: string
          id: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          id?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      site_visits: {
        Row: {
          id: string
          user_id: string | null
          visit_date: string
          visited_at: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          user_id?: string | null
          visit_date?: string
          visited_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          visit_date?: string
          visited_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "site_visits_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      software_releases: {
        Row: {
          author: string | null
          created_at: string
          created_by: string | null
          description: string | null
          downloads: number
          file_name: string
          file_path: string
          file_size: number
          id: string
          name: string
          platform: string
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          author?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          downloads?: number
          file_name: string
          file_path: string
          file_size?: number
          id?: string
          name: string
          platform: string
          updated_at?: string
          version?: string
        }
        Update: {
          author?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          downloads?: number
          file_name?: string
          file_path?: string
          file_size?: number
          id?: string
          name?: string
          platform?: string
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      specialist_order_participants: {
        Row: {
          created_at: string
          id: string
          order_id: string
          role: string
          specialist_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          role?: string
          specialist_id: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          role?: string
          specialist_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_order_participants_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "specialist_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_orders: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          financial_notes: string | null
          financials_updated_at: string | null
          id: string
          is_test: boolean
          notes: string | null
          order_amount: number | null
          order_date: string
          order_expenses: number | null
          order_number: number
          order_type: string
          price: number | null
          representative_id: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          financial_notes?: string | null
          financials_updated_at?: string | null
          id?: string
          is_test?: boolean
          notes?: string | null
          order_amount?: number | null
          order_date: string
          order_expenses?: number | null
          order_number?: number
          order_type?: string
          price?: number | null
          representative_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          financial_notes?: string | null
          financials_updated_at?: string | null
          id?: string
          is_test?: boolean
          notes?: string | null
          order_amount?: number | null
          order_date?: string
          order_expenses?: number | null
          order_number?: number
          order_type?: string
          price?: number | null
          representative_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_orders_representative_id_fkey"
            columns: ["representative_id"]
            isOneToOne: false
            referencedRelation: "representatives"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_payouts: {
        Row: {
          admin_notes: string | null
          amount: number
          confirmed_at: string | null
          created_at: string
          id: string
          notes: string | null
          order_id: string
          paid_at: string | null
          paid_by: string | null
          role_at_calculation: string | null
          specialist_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_id: string
          paid_at?: string | null
          paid_by?: string | null
          role_at_calculation?: string | null
          specialist_id: string
          status?: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          confirmed_at?: string | null
          created_at?: string
          id?: string
          notes?: string | null
          order_id?: string
          paid_at?: string | null
          paid_by?: string | null
          role_at_calculation?: string | null
          specialist_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_payouts_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "specialist_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "specialist_payouts_paid_by_fkey"
            columns: ["paid_by"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "specialist_payouts_specialist_id_fkey"
            columns: ["specialist_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
        ]
      }
      studio_partners: {
        Row: {
          category: string
          created_at: string
          description: string | null
          discount_offer: string | null
          id: string
          instagram_url: string | null
          is_active: boolean
          logo_url: string | null
          name: string
          phone: string | null
          sort_order: number
          updated_at: string
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          discount_offer?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean
          logo_url?: string | null
          name: string
          phone?: string | null
          sort_order?: number
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          discount_offer?: string | null
          id?: string
          instagram_url?: string | null
          is_active?: boolean
          logo_url?: string | null
          name?: string
          phone?: string | null
          sort_order?: number
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      support_tickets: {
        Row: {
          admin_response: string | null
          attachment_url: string | null
          category: string
          closed_at: string | null
          created_at: string
          guest_email: string | null
          guest_name: string | null
          id: string
          message: string
          priority: string
          responded_at: string | null
          responded_by: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_response?: string | null
          attachment_url?: string | null
          category?: string
          closed_at?: string | null
          created_at?: string
          guest_email?: string | null
          guest_name?: string | null
          id?: string
          message: string
          priority?: string
          responded_at?: string | null
          responded_by?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          admin_response?: string | null
          attachment_url?: string | null
          category?: string
          closed_at?: string | null
          created_at?: string
          guest_email?: string | null
          guest_name?: string | null
          id?: string
          message?: string
          priority?: string
          responded_at?: string | null
          responded_by?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      team_albums: {
        Row: {
          cover_url: string | null
          created_at: string
          created_by: string
          description: string | null
          event_date: string | null
          id: string
          organization_id: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          event_date?: string | null
          id?: string
          organization_id: string
          title: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          event_date?: string | null
          id?: string
          organization_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_albums_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_events: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          duration_minutes: number
          id: string
          is_public: boolean
          kind: string
          link: string | null
          location: string | null
          material_id: string | null
          organization_id: string
          public_until: string | null
          starts_at: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number
          id?: string
          is_public?: boolean
          kind?: string
          link?: string | null
          location?: string | null
          material_id?: string | null
          organization_id: string
          public_until?: string | null
          starts_at: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          duration_minutes?: number
          id?: string
          is_public?: boolean
          kind?: string
          link?: string | null
          location?: string | null
          material_id?: string | null
          organization_id?: string
          public_until?: string | null
          starts_at?: string
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_events_material_id_fkey"
            columns: ["material_id"]
            isOneToOne: false
            referencedRelation: "team_materials"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_materials: {
        Row: {
          body: string | null
          category: string
          created_at: string
          id: string
          organization_id: string
          slides: string[]
          sort_order: number
          title: string
          updated_at: string
          url: string | null
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          category?: string
          created_at?: string
          id?: string
          organization_id: string
          slides?: string[]
          sort_order?: number
          title: string
          updated_at?: string
          url?: string | null
        }
        Update: {
          body?: string | null
          category?: string
          created_at?: string
          id?: string
          organization_id?: string
          slides?: string[]
          sort_order?: number
          title?: string
          updated_at?: string
          url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_materials_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_message_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          message_id: string
          organization_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          message_id: string
          organization_id: string
          user_id?: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          message_id?: string
          organization_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "team_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      team_messages: {
        Row: {
          attachment_name: string | null
          attachment_type: string | null
          attachment_url: string | null
          content: string
          created_at: string
          id: string
          is_pinned: boolean
          organization_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          organization_id: string
          user_id?: string
        }
        Update: {
          attachment_name?: string | null
          attachment_type?: string | null
          attachment_url?: string | null
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          organization_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_messages_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_onboarding: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          step_key: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          step_key: string
          user_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          step_key?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_onboarding_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_partners: {
        Row: {
          album_editor_confirmed: boolean
          co_full_name: string | null
          co_phone: string | null
          co_user_id: string | null
          created_at: string
          current_level: string | null
          focus_status: string
          full_name: string
          goal_actions: NonNullable<Json>
          id: string
          is_platinum: boolean
          notes: string | null
          organization_id: string
          personal_pv: number
          phone: string | null
          sponsor_id: string | null
          status: string
          target_date: string | null
          target_level: string | null
          target_note: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          album_editor_confirmed?: boolean
          co_full_name?: string | null
          co_phone?: string | null
          co_user_id?: string | null
          created_at?: string
          current_level?: string | null
          focus_status?: string
          full_name: string
          goal_actions?: NonNullable<Json>
          id?: string
          is_platinum?: boolean
          notes?: string | null
          organization_id: string
          personal_pv?: number
          phone?: string | null
          sponsor_id?: string | null
          status?: string
          target_date?: string | null
          target_level?: string | null
          target_note?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          album_editor_confirmed?: boolean
          co_full_name?: string | null
          co_phone?: string | null
          co_user_id?: string | null
          created_at?: string
          current_level?: string | null
          focus_status?: string
          full_name?: string
          goal_actions?: NonNullable<Json>
          id?: string
          is_platinum?: boolean
          notes?: string | null
          organization_id?: string
          personal_pv?: number
          phone?: string | null
          sponsor_id?: string | null
          status?: string
          target_date?: string | null
          target_level?: string | null
          target_note?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_partners_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_partners_sponsor_id_fkey"
            columns: ["sponsor_id"]
            isOneToOne: false
            referencedRelation: "team_partners"
            referencedColumns: ["id"]
          },
        ]
      }
      team_photos: {
        Row: {
          album_id: string
          caption: string | null
          created_at: string
          created_by: string
          id: string
          organization_id: string
          sort_order: number
          url: string
        }
        ComputedFields: never
        Insert: {
          album_id: string
          caption?: string | null
          created_at?: string
          created_by?: string
          id?: string
          organization_id: string
          sort_order?: number
          url: string
        }
        Update: {
          album_id?: string
          caption?: string | null
          created_at?: string
          created_by?: string
          id?: string
          organization_id?: string
          sort_order?: number
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "team_photos_album_id_fkey"
            columns: ["album_id"]
            isOneToOne: false
            referencedRelation: "team_albums"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_photos_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      team_presentation_leads: {
        Row: {
          created_at: string
          event_id: string
          id: string
          inviter_id: string | null
          message: string | null
          name: string
          organization_id: string
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          inviter_id?: string | null
          message?: string | null
          name: string
          organization_id: string
          phone?: string | null
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          inviter_id?: string | null
          message?: string | null
          name?: string
          organization_id?: string
          phone?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "team_presentation_leads_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "team_events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "team_presentation_leads_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      tent_reports: {
        Row: {
          booklets: number
          contacts: number
          created_at: string
          created_by: string | null
          id: string
          newspapers: number
          notes: string | null
          other_materials: number
          report_date: string
          tent_id: string
        }
        ComputedFields: never
        Insert: {
          booklets?: number
          contacts?: number
          created_at?: string
          created_by?: string | null
          id?: string
          newspapers?: number
          notes?: string | null
          other_materials?: number
          report_date?: string
          tent_id: string
        }
        Update: {
          booklets?: number
          contacts?: number
          created_at?: string
          created_by?: string | null
          id?: string
          newspapers?: number
          notes?: string | null
          other_materials?: number
          report_date?: string
          tent_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tent_reports_tent_id_fkey"
            columns: ["tent_id"]
            isOneToOne: false
            referencedRelation: "campaign_tents"
            referencedColumns: ["id"]
          },
        ]
      }
      transactions: {
        Row: {
          approved_by_admin: boolean | null
          buyer_id: string | null
          created_at: string | null
          id: string
          price_per_share: number | null
          quantity: number
          seller_id: string | null
          share_id: string | null
          status: string
          total_price: number
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          approved_by_admin?: boolean | null
          buyer_id?: string | null
          created_at?: string | null
          id?: string
          price_per_share?: number | null
          quantity: number
          seller_id?: string | null
          share_id?: string | null
          status?: string
          total_price: number
          updated_at?: string | null
        }
        Update: {
          approved_by_admin?: boolean | null
          buyer_id?: string | null
          created_at?: string | null
          id?: string
          price_per_share?: number | null
          quantity?: number
          seller_id?: string | null
          share_id?: string | null
          status?: string
          total_price?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transactions_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transactions_share_id_fkey"
            columns: ["share_id"]
            isOneToOne: false
            referencedRelation: "market"
            referencedColumns: ["id"]
          },
        ]
      }
      user_certificates: {
        Row: {
          created_at: string
          discount_type: string
          discount_value: number
          id: string
          is_active: boolean
          is_gift: boolean
          issued_by: string | null
          note: string | null
          purchase_amount_uah: number | null
          purchased_by: string | null
          tier: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean
          is_gift?: boolean
          issued_by?: string | null
          note?: string | null
          purchase_amount_uah?: number | null
          purchased_by?: string | null
          tier?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          discount_type?: string
          discount_value?: number
          id?: string
          is_active?: boolean
          is_gift?: boolean
          issued_by?: string | null
          note?: string | null
          purchase_amount_uah?: number | null
          purchased_by?: string | null
          tier?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_files: {
        Row: {
          created_at: string | null
          file_type: string
          file_url: string
          folder_id: string | null
          id: string
          title: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          file_type?: string
          file_url: string
          folder_id?: string | null
          id?: string
          title?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          file_type?: string
          file_url?: string
          folder_id?: string | null
          id?: string
          title?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_files_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "user_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      user_folders: {
        Row: {
          created_at: string | null
          id: string
          name: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      user_follows: {
        Row: {
          created_at: string
          follower_id: string
          following_id: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          follower_id: string
          following_id: string
          id?: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          following_id?: string
          id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_vip_memberships: {
        Row: {
          created_at: string
          custom_banner_url: string | null
          custom_name_color: string | null
          expires_at: string | null
          granted_by: string | null
          id: string
          is_lifetime: boolean
          last_birthday_gift_year: number | null
          last_monthly_bonus_at: string | null
          started_at: string
          tier: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          custom_banner_url?: string | null
          custom_name_color?: string | null
          expires_at?: string | null
          granted_by?: string | null
          id?: string
          is_lifetime?: boolean
          last_birthday_gift_year?: number | null
          last_monthly_bonus_at?: string | null
          started_at?: string
          tier: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          custom_banner_url?: string | null
          custom_name_color?: string | null
          expires_at?: string | null
          granted_by?: string | null
          id?: string
          is_lifetime?: boolean
          last_birthday_gift_year?: number | null
          last_monthly_bonus_at?: string | null
          started_at?: string
          tier?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          avatar_url: string | null
          banner_url: string | null
          bio: string | null
          categories: string[] | null
          city: string | null
          country: string | null
          created_at: string | null
          date_of_birth: string | null
          facebook: string | null
          founder_admin: boolean | null
          full_name: string | null
          id: string
          instagram: string | null
          is_admin: boolean | null
          is_blocked: boolean | null
          is_shareholder: boolean | null
          last_seen: string | null
          phone_number: string
          theme: string | null
          title: string | null
          viber: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          banner_url?: string | null
          bio?: string | null
          categories?: string[] | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          facebook?: string | null
          founder_admin?: boolean | null
          full_name?: string | null
          id?: string
          instagram?: string | null
          is_admin?: boolean | null
          is_blocked?: boolean | null
          is_shareholder?: boolean | null
          last_seen?: string | null
          phone_number: string
          theme?: string | null
          title?: string | null
          viber?: string | null
          website?: string | null
        }
        Update: {
          avatar_url?: string | null
          banner_url?: string | null
          bio?: string | null
          categories?: string[] | null
          city?: string | null
          country?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          facebook?: string | null
          founder_admin?: boolean | null
          full_name?: string | null
          id?: string
          instagram?: string | null
          is_admin?: boolean | null
          is_blocked?: boolean | null
          is_shareholder?: boolean | null
          last_seen?: string | null
          phone_number?: string
          theme?: string | null
          title?: string | null
          viber?: string | null
          website?: string | null
        }
        Relationships: []
      }
      vip_bible_state: {
        Row: {
          created_at: string
          data: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vip_documents: {
        Row: {
          content: string
          created_at: string
          id: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vip_events: {
        Row: {
          color: string
          created_at: string
          description: string | null
          ends_at: string | null
          event_type: string
          id: string
          linked_order_id: string | null
          location: string | null
          starts_at: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          description?: string | null
          ends_at?: string | null
          event_type?: string
          id?: string
          linked_order_id?: string | null
          location?: string | null
          starts_at: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          description?: string | null
          ends_at?: string | null
          event_type?: string
          id?: string
          linked_order_id?: string | null
          location?: string | null
          starts_at?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vip_notes: {
        Row: {
          color: string
          content: string
          created_at: string
          id: string
          is_pinned: boolean
          tags: string[]
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          tags?: string[]
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          color?: string
          content?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          tags?: string[]
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vip_purchase_requests: {
        Row: {
          admin_note: string | null
          amount_uah: number
          approved_at: string | null
          approved_by: string | null
          buyer_id: string
          buyer_note: string | null
          created_at: string
          duration_days: number
          id: string
          is_gift: boolean
          membership_id: string | null
          recipient_id: string | null
          recipient_phone: string | null
          status: string
          tier: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_note?: string | null
          amount_uah: number
          approved_at?: string | null
          approved_by?: string | null
          buyer_id: string
          buyer_note?: string | null
          created_at?: string
          duration_days: number
          id?: string
          is_gift?: boolean
          membership_id?: string | null
          recipient_id?: string | null
          recipient_phone?: string | null
          status?: string
          tier: string
          updated_at?: string
        }
        Update: {
          admin_note?: string | null
          amount_uah?: number
          approved_at?: string | null
          approved_by?: string | null
          buyer_id?: string
          buyer_note?: string | null
          created_at?: string
          duration_days?: number
          id?: string
          is_gift?: boolean
          membership_id?: string | null
          recipient_id?: string | null
          recipient_phone?: string | null
          status?: string
          tier?: string
          updated_at?: string
        }
        Relationships: []
      }
      vip_reminders: {
        Row: {
          created_at: string
          description: string | null
          id: string
          notified_at: string | null
          push_enabled: boolean
          remind_at: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          notified_at?: string | null
          push_enabled?: boolean
          remind_at: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          notified_at?: string | null
          push_enabled?: boolean
          remind_at?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      vip_tiers: {
        Row: {
          badge_icon: string
          banner_animation: string
          birthday_bonus_uah: number
          created_at: string
          description: string | null
          discount_percent: number
          duration_days: number
          gradient: string
          highlight: boolean
          id: string
          is_active: boolean
          label: string
          monthly_bonus_uah: number
          name_color: string | null
          perks: NonNullable<Json>
          price_uah: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          badge_icon?: string
          banner_animation?: string
          birthday_bonus_uah?: number
          created_at?: string
          description?: string | null
          discount_percent?: number
          duration_days?: number
          gradient?: string
          highlight?: boolean
          id: string
          is_active?: boolean
          label: string
          monthly_bonus_uah?: number
          name_color?: string | null
          perks?: NonNullable<Json>
          price_uah?: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          badge_icon?: string
          banner_animation?: string
          birthday_bonus_uah?: number
          created_at?: string
          description?: string | null
          discount_percent?: number
          duration_days?: number
          gradient?: string
          highlight?: boolean
          id?: string
          is_active?: boolean
          label?: string
          monthly_bonus_uah?: number
          name_color?: string | null
          perks?: NonNullable<Json>
          price_uah?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      _path_from_url: {
        Args: { _bucket: string; _url: string }
        Returns: string
      }
      accept_representative_invite: {
        Args: { _invite_id: string }
        Returns: undefined
      }
      add_members_to_group: {
        Args: { _conv_id: string; _user_ids: string[] }
        Returns: undefined
      }
      admin_delete_all_test_data: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_delete_order_financials: {
        Args: { _delete_order?: boolean; _order_id: string }
        Returns: Json
      }
      admin_finance_integrity_report: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      admin_force_confirm_payout: {
        Args: { _payout_id: string }
        Returns: undefined
      }
      admin_force_confirm_rep_payout: {
        Args: { _payout_id: string }
        Returns: undefined
      }
      admin_force_confirm_spec_payout: {
        Args: { _payout_id: string }
        Returns: undefined
      }
      admin_test_data_summary: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      approve_certificate_purchase: {
        Args: { _admin_note?: string; _request_id: string }
        Returns: undefined
      }
      approve_share_transaction: {
        Args: { _transaction_id: string }
        Returns: undefined
      }
      approve_vip_purchase: {
        Args: { _admin_note?: string; _request_id: string }
        Returns: string
      }
      asset_upgrade_with_contribution: {
        Args: {
          _acquired_at: string
          _category_id: string
          _condition: string
          _contributions: Json
          _new_description: string
          _new_name: string
          _new_price: number
          _note?: string
          _old_item_id: string
          _sale_amount: number
        }
        Returns: Json
      }
      assign_default_role: { Args: { _user_id: string }; Returns: undefined }
      bind_team_partner: {
        Args: { _as_co?: boolean; _partner_id: string; _user_id: string }
        Returns: undefined
      }
      campaign_progress: {
        Args: { _campaign_id: string }
        Returns: {
          ballots: number
          hq_id: string
          invalid: number
          precincts: number
          protocols: number
          voters: number
        }[]
      }
      campaign_results: {
        Args: { _campaign_id: string }
        Returns: {
          candidate_id: string
          hq_id: string
          votes: number
        }[]
      }
      can_access_protocol_file: {
        Args: { _name: string; _write: boolean }
        Returns: boolean
      }
      can_access_user_public_data: {
        Args: { target_user_id: string }
        Returns: boolean
      }
      can_manage_hq: {
        Args: { _hq_id: string; _user_id: string }
        Returns: boolean
      }
      can_post_in_group: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      can_view_organization: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      cancel_share_transaction: {
        Args: { _transaction_id: string }
        Returns: undefined
      }
      check_admin_access: { Args: Record<PropertyKey, never>; Returns: boolean }
      claim_vip_birthday_gift: { Args: { _user_id: string }; Returns: Json }
      claim_vip_monthly_bonus: { Args: { _user_id: string }; Returns: Json }
      confirm_payout: { Args: { _payout_id: string }; Returns: undefined }
      confirm_rep_payout: { Args: { _payout_id: string }; Returns: undefined }
      confirm_spec_payout: { Args: { _payout_id: string }; Returns: undefined }
      count_software_download: { Args: { _id: string }; Returns: undefined }
      create_group_conversation: {
        Args: { _member_ids: string[]; _title: string }
        Returns: string
      }
      create_share_listing: {
        Args: { _note?: string; _quantity: number }
        Returns: string
      }
      create_stock_notification: {
        Args: { _link?: string; _message: string; _user_id: string }
        Returns: undefined
      }
      enqueue_storage_cleanup: { Args: { _items: Json }; Returns: undefined }
      ensure_user_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          banner_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          facebook: string
          founder_admin: boolean
          full_name: string
          has_password: boolean
          id: string
          instagram: string
          is_admin: boolean
          is_shareholder: boolean
          phone_number: string
          title: string
          viber: string
          website: string
        }[]
      }
      get_all_shareholders_shares: {
        Args: Record<PropertyKey, never>
        Returns: {
          quantity: number
          user_id: string
        }[]
      }
      get_analytics_overview:
        | {
            Args: {
              _country_filter?: string
              _end_date: string
              _path_filter?: string
              _start_date: string
            }
            Returns: {
              daily_stats: Json
              top_countries: Json
              top_pages: Json
              top_sources: Json
              total_pageviews: number
              total_sessions: number
              unique_visitors: number
            }[]
          }
        | {
            Args: {
              _country_filter?: string
              _end_date: string
              _path_filter?: string
              _start_date: string
              _traffic_filter?: string
            }
            Returns: {
              daily_stats: Json
              top_countries: Json
              top_pages: Json
              top_sources: Json
              total_pageviews: number
              total_sessions: number
              unique_visitors: number
            }[]
          }
      get_assistant_settings: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_confirmed_orders_for_forecast: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          order_amount: number
          order_date: string
          order_expenses: number
          status: string
          title: string
        }[]
      }
      get_conversation_member_role: {
        Args: { _conv_id: string; _user_id: string }
        Returns: string
      }
      get_conversion_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          confirmed_orders: number
          conversion_rate: number
          total_orders: number
          total_profit: number
          total_revenue: number
        }[]
      }
      get_daily_popular_posts: {
        Args: { _day_end: string; _day_start: string }
        Returns: {
          category: string
          content: string
          created_at: string
          group_id: string
          id: string
          media_url: string
          posted_as_group: boolean
          reaction_count: number
          user_id: string
        }[]
      }
      get_detailed_profile: {
        Args: { target_user_id: string }
        Returns: {
          avatar_url: string
          banner_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          date_of_birth: string
          facebook: string
          full_name: string
          id: string
          instagram: string
          is_shareholder: boolean
          title: string
          viber: string
          website: string
        }[]
      }
      get_financial_audit_log: {
        Args: { _order_id?: string }
        Returns: {
          created_at: string
          id: string
          net_profit: number
          order_id: string
          representatives_total: number
          shareholders_total: number
          unallocated_added: number
          unallocated_used: number
        }[]
        SetofOptions: {
          from: "*"
          to: "financial_audit_log"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_financial_stats: {
        Args: { _period?: string }
        Returns: {
          total_orders: number
          total_profit: number
          total_representatives_paid: number
          total_shareholders_paid: number
          total_unallocated: number
        }[]
      }
      get_group_daily_stats: {
        Args: { _days?: number; _group_id: string }
        Returns: {
          day: string
          guest_views: number
          member_views: number
          unique_viewers: number
          views: number
        }[]
      }
      get_group_stats: {
        Args: { _group_id: string }
        Returns: {
          members_count: number
          posts_count: number
          unique_viewers: number
          views_30d: number
          views_7d: number
          views_total: number
        }[]
      }
      get_issued_shares_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_minimal_public_profiles: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          is_shareholder: boolean
          title: string
        }[]
      }
      get_my_profile: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          banner_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          date_of_birth: string
          facebook: string
          founder_admin: boolean
          full_name: string
          has_password: boolean
          id: string
          instagram: string
          is_admin: boolean
          is_shareholder: boolean
          phone_number: string
          title: string
          viber: string
          website: string
        }[]
      }
      get_my_representative_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          avg_check: number
          orders_count: number
          team_size: number
          total_earnings: number
        }[]
      }
      get_my_team_platinum: {
        Args: { _org_id: string }
        Returns: {
          co_full_name: string
          full_name: string
          phone: string
        }[]
      }
      get_or_create_direct_conversation: {
        Args: { _other_user_id: string }
        Returns: string
      }
      get_public_presentation: {
        Args: { _event_id: string; _ref: string }
        Returns: Json
      }
      get_representative_stats: {
        Args: { _user_id: string }
        Returns: {
          avg_check: number
          orders_count: number
          team_size: number
          total_earnings: number
        }[]
      }
      get_safe_public_profiles: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          full_name: string
          id: string
          is_shareholder: boolean
          title: string
        }[]
      }
      get_safe_public_profiles_by_ids: {
        Args: { _ids: string[] }
        Returns: {
          avatar_url: string
          bio: string
          created_at: string
          full_name: string
          id: string
          is_shareholder: boolean
          title: string
        }[]
      }
      get_specialists: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          full_name: string
          id: string
          title: string
        }[]
      }
      get_storage_admin_db_stats: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      get_team_tree: {
        Args: { _representative_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          level: number
          parent_id: string
          role: string
          user_id: string
        }[]
      }
      get_title_by_share_percent: {
        Args: { _percent: number }
        Returns: string
      }
      get_top_representatives: {
        Args: { _period?: string }
        Returns: {
          avatar_url: string
          earnings: number
          full_name: string
          orders_count: number
          user_id: string
        }[]
      }
      get_upcoming_client_greetings: {
        Args: { _days?: number }
        Returns: {
          avatar_url: string
          client_name: string
          client_type: string
          client_user_id: string
          days_left: number
          event_date: string
          event_id: string
          event_type: string
          greeting_enabled: boolean
          next_date: string
          notes: string
          prep_days: number
          title: string
          years_count: number
        }[]
      }
      get_user_by_phone: {
        Args: { _phone_number: string }
        Returns: {
          avatar_url: string
          banner_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          facebook: string
          founder_admin: boolean
          full_name: string
          id: string
          instagram: string
          is_admin: boolean
          is_shareholder: boolean
          phone_number: string
          title: string
          viber: string
          website: string
        }[]
      }
      get_user_conversations: {
        Args: { _user_id: string }
        Returns: {
          avatar_url: string
          conversation_id: string
          description: string
          last_message_at: string
          last_message_text: string
          member_count: number
          member_ids: string[]
          my_role: string
          title: string
          type: string
          unread_count: number
        }[]
      }
      get_user_friends: {
        Args: { _user_id: string }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
        }[]
      }
      get_user_roles_array: { Args: { user_id: string }; Returns: string[] }
      get_user_vip_tier: { Args: { _user_id: string }; Returns: string }
      get_users_for_admin: {
        Args: Record<PropertyKey, never>
        Returns: {
          avatar_url: string
          banner_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          email: string
          email_confirmed_at: string
          facebook: string
          founder_admin: boolean
          full_name: string
          has_password: boolean
          id: string
          instagram: string
          is_admin: boolean
          is_blocked: boolean
          is_shareholder: boolean
          last_seen: string
          phone_number: string
          title: string
          viber: string
          website: string
        }[]
      }
      get_users_last_seen: {
        Args: { _ids: string[] }
        Returns: {
          id: string
          last_seen: string
        }[]
      }
      get_vip_discount_percent: { Args: { _user_id: string }; Returns: number }
      get_visit_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          visits_month: number
          visits_today: number
          visits_year: number
        }[]
      }
      has_active_vip: { Args: { _user_id: string }; Returns: boolean }
      has_any_org_access: { Args: Record<PropertyKey, never>; Returns: boolean }
      has_party_access: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_stock_market_access: { Args: { _user_id: string }; Returns: boolean }
      invoke_push_notification: {
        Args: { _body: string; _title: string; _url: string; _user_id: string }
        Returns: undefined
      }
      is_ad_manager: { Args: { _user_id: string }; Returns: boolean }
      is_admin: { Args: { user_id: string }; Returns: boolean }
      is_admin_user: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_campaign_trainee: {
        Args: {
          _campaign_id: string
          _precinct_id: string
          _role: string
          _user_id: string
        }
        Returns: boolean
      }
      is_conversation_member: {
        Args: { _conv_id: string; _user_id: string }
        Returns: boolean
      }
      is_group_admin: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      is_group_member: {
        Args: { _group_id: string; _user_id: string }
        Returns: boolean
      }
      is_group_public: { Args: { _group_id: string }; Returns: boolean }
      is_order_creator: {
        Args: { _order_id: string; _user_id: string }
        Returns: boolean
      }
      is_order_participant: {
        Args: { _order_id: string; _user_id: string }
        Returns: boolean
      }
      is_org_manager: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_org_member: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_party_officer: {
        Args: { _bodies: string[]; _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_team_album_editor: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
      is_user_admin: { Args: { _user_id: string }; Returns: boolean }
      leave_conversation: { Args: { _conv_id: string }; Returns: undefined }
      mark_conversation_read: { Args: { _conv_id: string }; Returns: undefined }
      mark_payout_paid: {
        Args: { _admin_notes?: string; _payout_id: string }
        Returns: undefined
      }
      mark_rep_payout_paid: {
        Args: { _admin_notes?: string; _payout_id: string }
        Returns: undefined
      }
      mark_spec_payout_paid: {
        Args: { _admin_notes?: string; _payout_id: string }
        Returns: undefined
      }
      notify_admins_stock_event: {
        Args: { _link?: string; _message: string }
        Returns: undefined
      }
      notify_client_anniversaries: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      notify_friend_birthdays: {
        Args: Record<PropertyKey, never>
        Returns: Json
      }
      open_party_chat: {
        Args: { _hq_id: string; _kind: string; _org_id: string }
        Returns: string
      }
      process_ad_order: { Args: { _ad_order_id: string }; Returns: Json }
      process_order_profit: { Args: { _order_id: string }; Returns: Json }
      record_feed_ad_event: {
        Args: { _ad_id: string; _kind: string }
        Returns: undefined
      }
      record_visit: { Args: Record<PropertyKey, never>; Returns: undefined }
      reject_certificate_purchase: {
        Args: { _admin_note?: string; _request_id: string }
        Returns: undefined
      }
      reject_share_transaction: {
        Args: { _transaction_id: string }
        Returns: undefined
      }
      remove_member_from_group: {
        Args: { _conv_id: string; _user_id: string }
        Returns: undefined
      }
      search_greeting_recipients: {
        Args: { _q: string }
        Returns: {
          avatar_url: string
          date_of_birth: string
          full_name: string
          id: string
        }[]
      }
      search_marketplace_listings: {
        Args: {
          p_category_id?: string
          p_city?: string
          p_condition?: string
          p_deal_type?: string
          p_limit?: number
          p_max_price?: number
          p_min_price?: number
          p_search?: string
          p_sort_by?: string
        }
        Returns: {
          category_id: string
          city: string | null
          condition: string
          contact_method: string | null
          contact_phone: string | null
          cover_image_url: string | null
          created_at: string
          currency: string
          deal_type: string
          description: string | null
          id: string
          is_negotiable: boolean
          is_vip_boost: boolean
          price: number
          status: string
          title: string
          updated_at: string
          user_id: string
          video_url: string | null
          views_count: number
        }[]
        SetofOptions: {
          from: "*"
          to: "marketplace_listings"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      search_users_public: {
        Args: { search_term: string }
        Returns: {
          avatar_url: string
          full_name: string
          id: string
          is_shareholder: boolean
          title: string
        }[]
      }
      send_friend_request_notification: {
        Args: { p_receiver_id: string; p_sender_name: string }
        Returns: undefined
      }
      set_config: {
        Args: { parameter: string; value: string }
        Returns: undefined
      }
      set_current_user_context: {
        Args: { user_uuid: string }
        Returns: undefined
      }
      set_founder_admin_status: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      set_stock_market_access: {
        Args: { _access: string; _user_id: string }
        Returns: undefined
      }
      submit_presentation_lead: {
        Args: {
          _event_id: string
          _message: string
          _name: string
          _phone: string
          _ref: string
        }
        Returns: boolean
      }
      sync_all_shareholder_titles: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      sync_user_title: { Args: { _user_id: string }; Returns: undefined }
      team_can_view_partner: {
        Args: { _partner_id: string; _user_id: string }
        Returns: boolean
      }
      team_group_pv: { Args: { _partner_id: string }; Returns: number }
      team_in_my_subtree: {
        Args: { _partner_id: string; _user_id: string }
        Returns: boolean
      }
      team_my_partner_id: {
        Args: { _org_id: string; _user_id: string }
        Returns: string
      }
      update_conversation_avatar: {
        Args: { _avatar_url: string; _conv_id: string }
        Returns: undefined
      }
      update_conversation_description: {
        Args: { _conv_id: string; _description: string }
        Returns: undefined
      }
      update_conversation_title: {
        Args: { _conv_id: string; _title: string }
        Returns: undefined
      }
      update_member_role: {
        Args: { _conv_id: string; _new_role: string; _user_id: string }
        Returns: undefined
      }
      user_exists_by_phone: {
        Args: { _phone_number: string }
        Returns: boolean
      }
      validate_user_credentials: {
        Args: { _input_password: string; _phone_number: string }
        Returns: {
          avatar_url: string
          banner_url: string
          bio: string
          categories: string[]
          city: string
          country: string
          created_at: string
          facebook: string
          founder_admin: boolean
          full_name: string
          has_password: boolean
          id: string
          instagram: string
          is_admin: boolean
          is_shareholder: boolean
          phone_number: string
          title: string
          viber: string
          website: string
        }[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "founder"
        | "shareholder"
        | "user"
        | "specialist"
        | "moderator"
        | "candidate"
        | "representative"
        | "manager"
        | "director"
        | "client"
      hq_level: "central" | "oblast" | "okrug" | "city" | "otg" | "village"
      org_type: "party" | "company" | "ngo" | "other"
      precinct_role: "commission" | "observer" | "media"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "founder",
        "shareholder",
        "user",
        "specialist",
        "moderator",
        "candidate",
        "representative",
        "manager",
        "director",
        "client",
      ],
      hq_level: ["central", "oblast", "okrug", "city", "otg", "village"],
      org_type: ["party", "company", "ngo", "other"],
      precinct_role: ["commission", "observer", "media"],
    },
  },
} as const
