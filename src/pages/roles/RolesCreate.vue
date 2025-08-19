<template>
  <form @submit.prevent="submit">
    <h1 class="h3 mb-3 fw-normal">Add New Role</h1>

    <div class="mb-3 mt-3 row">
      <label class="col-sm-2 col-form-label">Name</label>
      <div class="col-sm-10">
        <input v-model="formData.name" class="form-control" name="name">
      </div>
    </div>

    <div class="mb-3 row">
      <label class="col-sm-2 col-form-label">Permission</label>
      <div class="col-sm-10 d-flex flex-wrap">
        <div
            class="form-check form-check-inline col-3"
            v-for="permission in permissionList"
            :key="permission.id"
        >
          <input
              class="form-check-input"
              type="checkbox"
              :value="permission.id.toString()"
              v-model="formData.permissions"
          >
          <label class="form-check-label">{{ permission.name }}</label>
        </div>
      </div>
    </div>

    <button class="btn btn-outline-secondary" type="submit">Save</button>
  </form>
</template>

<script lang="ts">
import { onMounted, reactive, ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";
import type { Permission } from "@/models/permission";

export default {
  name: "RoleCreate",
  setup() {
    const { push } = useRouter();

    const formData = reactive({
      name: "",
      permissions: [] as string[]
    });

    const permissionList = ref<Permission[]>([]);

    onMounted(async () => {
      try {
        const { data } = await axios.get<Permission[]>("permissions");
        permissionList.value = data;
      } catch (error) {
        console.error("Error fetching permissions:", error);
      }
    });

    const submit = async () => {
      try {
        const response = await axios.post("roles", {
          name: formData.name,
          permissions: formData.permissions
        });

        console.log("Role created:", response.data);
        alert("Role created successfully");
        await push("/roles");
      } catch (error: any) {
        console.error("Error creating role:", error);

        if (error.response?.data?.Data?.error) {
          alert(error.response.data.Data.error);
        } else {
          alert("Failed to create role. Please try again.");
        }
      }
    };

    return {
      formData,
      permissionList,
      submit
    };
  }
};
</script>
