export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      asset_maintenance_plan: {
        Row: {
          created_at: string
          id: string
          maintenance_plan_name: string
          metadata: Json | null
          tenant_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          maintenance_plan_name: string
          metadata?: Json | null
          tenant_id: string
        }
        Update: {
          created_at?: string
          id?: string
          maintenance_plan_name?: string
          metadata?: Json | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_maintenance_plan_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_service_counts"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "asset_maintenance_plan_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_types"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "asset_maintenance_plan_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_service_status: {
        Row: {
          created_at: string
          id: string
          metadata: Json | null
          service_name: string
          tenant_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          metadata?: Json | null
          service_name: string
          tenant_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata?: Json | null
          service_name?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_service_status_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_service_counts"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "asset_service_status_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_types"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "asset_service_status_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_service_status_events: {
        Row: {
          asset_id: string
          changed_at: string
          id: string
          service_status: string
        }
        Insert: {
          asset_id: string
          changed_at?: string
          id?: string
          service_status: string
        }
        Update: {
          asset_id?: string
          changed_at?: string
          id?: string
          service_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_service_status_events_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "asset_service_status_events_service_status_fkey"
            columns: ["service_status"]
            isOneToOne: false
            referencedRelation: "asset_service_status"
            referencedColumns: ["id"]
          },
        ]
      }
      asset_types: {
        Row: {
          asset_type: string
          created_at: string
          id: string
          metadata: Json | null
          tenant_id: string
        }
        Insert: {
          asset_type: string
          created_at?: string
          id?: string
          metadata?: Json | null
          tenant_id: string
        }
        Update: {
          asset_type?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "asset_types_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_service_counts"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "asset_types_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_types"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "asset_types_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      assets: {
        Row: {
          asset_type: string
          created_at: string
          hub_id: string
          id: string
          reference_tag: string
          service_status: string
        }
        Insert: {
          asset_type: string
          created_at?: string
          hub_id: string
          id?: string
          reference_tag: string
          service_status: string
        }
        Update: {
          asset_type?: string
          created_at?: string
          hub_id?: string
          id?: string
          reference_tag?: string
          service_status?: string
        }
        Relationships: [
          {
            foreignKeyName: "assets_asset_type_fkey"
            columns: ["asset_type"]
            isOneToOne: false
            referencedRelation: "asset_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "tenant_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assets_service_status_fkey"
            columns: ["service_status"]
            isOneToOne: false
            referencedRelation: "asset_service_status"
            referencedColumns: ["id"]
          },
        ]
      }
      hub_users: {
        Row: {
          created_at: string
          hub_id: string
          id: string
          user_id: string
          user_role: string
        }
        Insert: {
          created_at?: string
          hub_id: string
          id?: string
          user_id: string
          user_role: string
        }
        Update: {
          created_at?: string
          hub_id?: string
          id?: string
          user_id?: string
          user_role?: string
        }
        Relationships: [
          {
            foreignKeyName: "hub_users_hub_id_fkey"
            columns: ["hub_id"]
            isOneToOne: false
            referencedRelation: "tenant_hubs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "hub_users_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      maintenance_records: {
        Row: {
          asset_id: string
          created_at: string
          created_by: string
          id: string
          maintenance_plan: string
          metadata: Json | null
          parts: string[] | null
        }
        Insert: {
          asset_id: string
          created_at?: string
          created_by: string
          id?: string
          maintenance_plan: string
          metadata?: Json | null
          parts?: string[] | null
        }
        Update: {
          asset_id?: string
          created_at?: string
          created_by?: string
          id?: string
          maintenance_plan?: string
          metadata?: Json | null
          parts?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_records_asset_id_fkey"
            columns: ["asset_id"]
            isOneToOne: false
            referencedRelation: "assets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_records_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "hub_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "maintenance_records_maintenance_plan_fkey"
            columns: ["maintenance_plan"]
            isOneToOne: false
            referencedRelation: "asset_maintenance_plan"
            referencedColumns: ["id"]
          },
        ]
      }
      parts: {
        Row: {
          id: string
          name: string
          price: number | null
          stock_count: number | null
          tenant_id: string
          unique_key: string | null
        }
        Insert: {
          id?: string
          name: string
          price?: number | null
          stock_count?: number | null
          tenant_id: string
          unique_key?: string | null
        }
        Update: {
          id?: string
          name?: string
          price?: number | null
          stock_count?: number | null
          tenant_id?: string
          unique_key?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "parts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_service_counts"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "parts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_types"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "parts_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          first_name: string
          id: string
          is_operator: boolean
          last_login_as_app: string | null
          last_name: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          first_name: string
          id: string
          is_operator?: boolean
          last_login_as_app?: string | null
          last_name: string
        }
        Update: {
          created_at?: string
          email?: string | null
          first_name?: string
          id?: string
          is_operator?: boolean
          last_login_as_app?: string | null
          last_name?: string
        }
        Relationships: []
      }
      tenant_hubs: {
        Row: {
          created_at: string
          display_name: string
          id: string
          tenant_id: string
        }
        Insert: {
          created_at?: string
          display_name: string
          id?: string
          tenant_id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_hubs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_service_counts"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "tenant_hubs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_types"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "tenant_hubs_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_users: {
        Row: {
          created_at: string
          id: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_users_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_service_counts"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "tenant_users_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenant_asset_types"
            referencedColumns: ["tenant_id"]
          },
          {
            foreignKeyName: "tenant_users_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tenant_users_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          company_name: string
          created_at: string
          display_name: string | null
          id: string
        }
        Insert: {
          company_name: string
          created_at?: string
          display_name?: string | null
          id?: string
        }
        Update: {
          company_name?: string
          created_at?: string
          display_name?: string | null
          id?: string
        }
        Relationships: []
      }
    }
    Views: {
      tenant_asset_service_counts: {
        Row: {
          asset_count: number | null
          company_name: string | null
          display_name: string | null
          service_status: string | null
          tenant_id: string | null
        }
        Relationships: []
      }
      tenant_asset_types: {
        Row: {
          asset_count: number | null
          asset_type: string | null
          company_name: string | null
          display_name: string | null
          tenant_id: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      is_hub_admin: { Args: { p_hub_id: string }; Returns: boolean }
      is_hub_tenant: { Args: { p_hub_id: string }; Returns: boolean }
      is_hub_user: { Args: { p_hub_id: string }; Returns: boolean }
      is_operator: { Args: never; Returns: boolean }
      is_tenant: { Args: { p_tenant_id: string }; Returns: boolean }
      onboard_assets: {
        Args: { primary_hub_id: string; primary_rows: Json }
        Returns: undefined
      }
      tenant_asset_status_trend: {
        Args: {
          p_asset_type?: string
          p_bucket: string
          p_hub_id?: string
          p_points: number
          p_tenant_id: string
        }
        Returns: {
          asset_count: number
          bucket: string
          hub_id: string
          hub_name: string
          service_name: string
          status_id: string
        }[]
      }
      tenant_hub_monthly_in_service_counts: {
        Args: { p_months?: number; p_tenant_id: string }
        Returns: {
          hub_id: string
          in_service_count: number
          month: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

