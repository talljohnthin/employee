import { BranchType } from "@/types";
import { createClient } from "@supabase/supabase-js";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxc2FpY25qbWVqbGljb2lmanFxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MDE3MzI0ODIsImV4cCI6MjAxNzMwODQ4Mn0.Fc0HEF6zjIU3iRq65FfcyE002bbNihrdNI949gYScIA";

export const supabase = createClient(
  "https://eqsaicnjmejlicoifjqq.supabase.co",
  supabaseKey
);

/*
  Attendance Table
*/

export async function getAttendance() {
  try {
    const { data, error } = await supabase.from("attendance").select();

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

/*
  Users Table
*/

export async function getUsers() {
  try {
    const { data, error } = await supabase.from("users").select();

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

/*
  SALES Table
*/

export async function getAllSales() {
  try {
    const tenDaysAgo = new Date();
    tenDaysAgo.setDate(tenDaysAgo.getDate() - 10);

    const { data, error } = await supabase
      .from("sales")
      .select()
      .gte("created_at", tenDaysAgo.toISOString())
      .order("created_at", { ascending: false });

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

// Get a single sale by ID
export async function getSaleById(saleId: string) {
  try {
    const { data, error } = await supabase
      .from("sales")
      .select()
      .eq("id", saleId)
      .single();

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

// Create a new sale
export async function createSale(newSale: any) {
  try {
    const { data, error } = await supabase.from("sales").insert([newSale]);

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

// Update an existing sale
export async function updateSale(saleId: string, updatedFields: any) {
  try {
    const { data, error } = await supabase
      .from("sales")
      .update(updatedFields)
      .eq("id", saleId);

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

// Delete a sale
export async function deleteSale(saleId: string) {
  try {
    const { data, error } = await supabase
      .from("sales")
      .delete()
      .eq("id", saleId);

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { error: "An unexpected error occurred." };
  }
}

// Find sale by date
export async function findSaleByDate(date: string, branch: BranchType) {
  try {
    const { data, error } = await supabase
      .from("sales")
      .select()
      .eq("date", date)
      .eq("branch", branch)
      .single();

    if (error) {
      return { error: error.message };
    }

    return data;
  } catch (error) {
    console.error("Unexpected error:", error);
    return { data: null, error: "An unexpected error occurred." };
  }
}
