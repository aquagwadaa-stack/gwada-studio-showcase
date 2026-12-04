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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      demandes: {
        Row: {
          details: Json
          email: string | null
          entreprise: string
          formulaire: string
          id: string
          recue_le: string
          source: string | null
          telephone: string | null
          traitee: boolean
        }
        Insert: {
          details?: Json
          email?: string | null
          entreprise: string
          formulaire: string
          id?: string
          recue_le?: string
          source?: string | null
          telephone?: string | null
          traitee?: boolean
        }
        Update: {
          details?: Json
          email?: string | null
          entreprise?: string
          formulaire?: string
          id?: string
          recue_le?: string
          source?: string | null
          telephone?: string | null
          traitee?: boolean
        }
        Relationships: []
      }
      nfc_cards: {
        Row: {
          active: boolean
          code: string
          created_at: string
          id: string
          merchant_name: string | null
          notes: string | null
          target_url: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          code: string
          created_at?: string
          id?: string
          merchant_name?: string | null
          notes?: string | null
          target_url?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string
          created_at?: string
          id?: string
          merchant_name?: string | null
          notes?: string | null
          target_url?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rdv_fermetures: {
        Row: {
          ajoute_le: string
          jour: string
          note: string | null
        }
        Insert: {
          ajoute_le?: string
          jour: string
          note?: string | null
        }
        Update: {
          ajoute_le?: string
          jour?: string
          note?: string | null
        }
        Relationships: []
      }
      rdv_horaires: {
        Row: {
          debut: string
          fin: string
          id: string
          jour: number
        }
        Insert: {
          debut: string
          fin: string
          id?: string
          jour: number
        }
        Update: {
          debut?: string
          fin?: string
          id?: string
          jour?: number
        }
        Relationships: []
      }
      rdv_reglages: {
        Row: {
          delai_minimum_heures: number
          duree_minutes: number
          horizon_jours: number
          id: boolean
          lien_visio: string | null
          modifie_le: string
        }
        Insert: {
          delai_minimum_heures?: number
          duree_minutes?: number
          horizon_jours?: number
          id?: boolean
          lien_visio?: string | null
          modifie_le?: string
        }
        Update: {
          delai_minimum_heures?: number
          duree_minutes?: number
          horizon_jours?: number
          id?: boolean
          lien_visio?: string | null
          modifie_le?: string
        }
        Relationships: []
      }
      rendez_vous: {
        Row: {
          cree_le: string
          debut: string
          email: string | null
          entreprise: string | null
          fin: string
          fuseau: string | null
          id: string
          langue: string
          message: string | null
          mode: string
          nom: string
          objet: string
          source: string | null
          statut: string
          telephone: string | null
        }
        Insert: {
          cree_le?: string
          debut: string
          email?: string | null
          entreprise?: string | null
          fin: string
          fuseau?: string | null
          id?: string
          langue?: string
          message?: string | null
          mode: string
          nom: string
          objet: string
          source?: string | null
          statut?: string
          telephone?: string | null
        }
        Update: {
          cree_le?: string
          debut?: string
          email?: string | null
          entreprise?: string | null
          fin?: string
          fuseau?: string | null
          id?: string
          langue?: string
          message?: string | null
          mode?: string
          nom?: string
          objet?: string
          source?: string | null
          statut?: string
          telephone?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      rdv_creneaux_libres: {
        Args: never
        Returns: {
          debut: string
          fin: string
        }[]
      }
      rdv_reserver: {
        Args: {
          p_debut: string
          p_email?: string
          p_entreprise?: string
          p_fuseau?: string
          p_langue?: string
          p_message?: string
          p_mode: string
          p_nom: string
          p_objet: string
          p_source?: string
          p_telephone?: string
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
    Enums: {},
  },
} as const
