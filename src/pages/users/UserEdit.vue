<template>
  <div>
    <h1 class="h3 mb-3 fw-normal">Edit User</h1>

    <form v-if="user" @submit.prevent="updateUser">
      <div class="mb-3">
        <label class="form-label">First Name</label>
        <input v-model="user.first_name" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Last Name</label>
        <input v-model="user.last_name" class="form-control" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Email</label>
        <input v-model="user.email" type="email" class="form-control" required />
      </div>

      <div class="mb-3">
        <label>Role</label>
        <select v-model="user.role_id" class="form-control" required>
          <option disabled value="">Select Role</option>
          <option v-for="role in roles" :key="role.id" :value="role.id">
            {{ role.name }}
          </option>
        </select>
      </div>

      <button type="submit" class="btn btn-primary">Update</button>
      <router-link to="/users" class="btn btn-secondary ms-2">Cancel</router-link>
    </form>
  </div>
</template>

<script lang="ts">
import { ref, onMounted } from "vue";
import axios from "axios";
import { useRoute, useRouter } from "vue-router";
import type { User } from "@/models/user";
import type { UserResponse } from "@/models/response/UserResponse";
import type { RolesResponse } from "@/models/response/RoleResponse";
import type { Role } from "@/models/role";

export default {
  name: "UserForm",
  setup() {
    const user = ref<User | null>(null);
    const roles = ref<Role[]>([]);
    const route = useRoute();
    const router = useRouter();
    const userId = Number(route.params.id);

    const fetchUser = async () => {
      try {
        const { data } = await axios.get<UserResponse>(`users/${userId}`);
        user.value = data.Data;
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };

    const fetchRoles = async () => {
      try {
        const { data } = await axios.get<RolesResponse>("roles");
        roles.value = data.Data;
      } catch (error) {
        console.error("Error fetching roles:", error);
      }
    };

    const updateUser = async () => {
      if (!user.value) return;
      try {
        await axios.put(`users/${userId}`, {
          id: user.value.id,
          first_name: user.value.first_name,
          last_name: user.value.last_name,
          email: user.value.email,
          role_id: user.value.role_id,
        });
        alert("User updated successfully");
        router.push("/users");
      } catch (error) {
        console.error("Error updating user:", error);
        alert("Failed to update user.");
      }
    };

    onMounted(() => {
      fetchUser();
      fetchRoles();
    });

    return { user, roles, updateUser };
  },
};
</script>
