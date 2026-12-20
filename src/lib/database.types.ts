
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "public": {
          Tables: {
            "admins": {
                  Row: {
                    "created_at": string,"email": string,"name": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"email": string,"name"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"email"?: string,"name"?: string | null
                  }
                  Relationships: [
                    
                  ]
                },"animal_internal": {
                  Row: {
                    "animal_id": string,"canil_ref": string | null,"kennel_location": string | null,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "animal_id": string,"canil_ref"?: string | null,"kennel_location"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "animal_id"?: string,"canil_ref"?: string | null,"kennel_location"?: string | null,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "animal_internal_animal_id_fkey"
      columns: ["animal_id"]
isOneToOne: true
      referencedRelation: "animals"
      referencedColumns: ["id"]
    }
                  ]
                },"animal_photos": {
                  Row: {
                    "animal_id": string,"created_at": string,"id": string,"is_cover": boolean,"position": number,"storage_path": string
                  }
                  ComputedFields: never
                  Insert: {
                    "animal_id": string,"created_at"?: string,"id"?: string,"is_cover"?: boolean,"position"?: number,"storage_path": string
                  }
                  Update: {
                    "animal_id"?: string,"created_at"?: string,"id"?: string,"is_cover"?: boolean,"position"?: number,"storage_path"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "animal_photos_animal_id_fkey"
      columns: ["animal_id"]
isOneToOne: false
      referencedRelation: "animals"
      referencedColumns: ["id"]
    }
                  ]
                },"animals": {
                  Row: {
                    "about_en": string | null,"about_pt": string | null,"about_pt_reviewed": boolean,"adopted_date": string | null,"age_group": Database["public"]['Enums']["age_group"] | null,"birth_date": string | null,"created_at": string,"date_in": string | null,"featured": boolean,"good_with_cats": Database["public"]['Enums']["yes_no_unknown"],"good_with_dogs": Database["public"]['Enums']["yes_no_unknown"],"good_with_kids": Database["public"]['Enums']["yes_no_unknown"],"id": string,"microchipped": boolean | null,"name": string,"neutered": boolean | null,"notion_id": string | null,"sex": Database["public"]['Enums']["sex"],"size": Database["public"]['Enums']["animal_size"] | null,"slug": string,"special_needs": string | null,"species": Database["public"]['Enums']["species"],"status": Database["public"]['Enums']["animal_status"],"updated_at": string,"updated_by": string | null,"vaccinated": boolean | null,"weight_kg": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "about_en"?: string | null,"about_pt"?: string | null,"about_pt_reviewed"?: boolean,"adopted_date"?: string | null,"age_group"?: Database["public"]['Enums']["age_group"] | null,"birth_date"?: string | null,"created_at"?: string,"date_in"?: string | null,"featured"?: boolean,"good_with_cats"?: Database["public"]['Enums']["yes_no_unknown"],"good_with_dogs"?: Database["public"]['Enums']["yes_no_unknown"],"good_with_kids"?: Database["public"]['Enums']["yes_no_unknown"],"id"?: string,"microchipped"?: boolean | null,"name": string,"neutered"?: boolean | null,"notion_id"?: string | null,"sex"?: Database["public"]['Enums']["sex"],"size"?: Database["public"]['Enums']["animal_size"] | null,"slug": string,"special_needs"?: string | null,"species": Database["public"]['Enums']["species"],"status"?: Database["public"]['Enums']["animal_status"],"updated_at"?: string,"updated_by"?: string | null,"vaccinated"?: boolean | null,"weight_kg"?: number | null
                  }
                  Update: {
                    "about_en"?: string | null,"about_pt"?: string | null,"about_pt_reviewed"?: boolean,"adopted_date"?: string | null,"age_group"?: Database["public"]['Enums']["age_group"] | null,"birth_date"?: string | null,"created_at"?: string,"date_in"?: string | null,"featured"?: boolean,"good_with_cats"?: Database["public"]['Enums']["yes_no_unknown"],"good_with_dogs"?: Database["public"]['Enums']["yes_no_unknown"],"good_with_kids"?: Database["public"]['Enums']["yes_no_unknown"],"id"?: string,"microchipped"?: boolean | null,"name"?: string,"neutered"?: boolean | null,"notion_id"?: string | null,"sex"?: Database["public"]['Enums']["sex"],"size"?: Database["public"]['Enums']["animal_size"] | null,"slug"?: string,"special_needs"?: string | null,"species"?: Database["public"]['Enums']["species"],"status"?: Database["public"]['Enums']["animal_status"],"updated_at"?: string,"updated_by"?: string | null,"vaccinated"?: boolean | null,"weight_kg"?: number | null
                  }
                  Relationships: [
                    
                  ]
                },"site_texts": {
                  Row: {
                    "key": string,"photo_path": string | null,"text_en": string,"text_pt": string,"text_pt_reviewed": boolean,"updated_at": string,"updated_by": string | null
                  }
                  ComputedFields: never
                  Insert: {
                    "key": string,"photo_path"?: string | null,"text_en"?: string,"text_pt"?: string,"text_pt_reviewed"?: boolean,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "key"?: string,"photo_path"?: string | null,"text_en"?: string,"text_pt"?: string,"text_pt_reviewed"?: boolean,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "is_admin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"is_public_status":
{ Args: { "s": Database["public"]['Enums']["animal_status"] }; Returns: boolean
                           },
"needs_photo_and_story":
{ Args: { "s": Database["public"]['Enums']["animal_status"] }; Returns: boolean
                           },
"slugify":
{ Args: { "value": string }; Returns: string
                           }
          }
          Enums: {
            "age_group": "baby"|"young"|"adult"|"senior","animal_size": "small"|"medium"|"large","animal_status": "draft"|"available"|"reserved"|"fostered"|"adopted"|"deceased","sex": "male"|"female"|"unknown","species": "dog"|"cat","yes_no_unknown": "yes"|"no"|"unknown"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "public": {
          Enums: {
            "age_group": ["baby", "young", "adult", "senior"],"animal_size": ["small", "medium", "large"],"animal_status": ["draft", "available", "reserved", "fostered", "adopted", "deceased"],"sex": ["male", "female", "unknown"],"species": ["dog", "cat"],"yes_no_unknown": ["yes", "no", "unknown"]
          }
        }
} as const
