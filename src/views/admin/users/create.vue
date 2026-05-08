<template>
    <div class="container">
        <div class="alert alert-success" v-if="successmsg">User Created Successfully</div>
        <div class="alert alert-danger" v-if="errorrmsg">User Already Exists</div>
        <h3><strong>Create User</strong></h3>
        <form @submit.prevent="submituser">
        <div class="row">

            <div class="col-md-8">
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Emri" v-model="user.name">
            </div>
            </div>

            <div class="col-md-8">
            <div class="form-group">
                <input type="email" class="form-control" placeholder="Emri" v-model="user.email">
            </div>
            </div>

            <div class="col-md-8">
            <div class="form-group">
                <input type="password" class="form-control" placeholder="Emri" v-model="user.password">
            </div>
            </div>

            <div class="col-md-8">
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Role" v-model="user.role">
            </div>
            </div>

            <div>
            <button type="submit" class="btn btn-dark">Create</button>
            </div>

        </div>
        </form>

    </div>


</template>




<script>
    export default {

        name: "create-user",
        layout: "adminPanel",
        middleware: "auth",

        data(){
            return{
            user: {},
            errorrmsg: false,
            successmsg: false
            }
        },
        methods: {
            submituser (){
            const url = process.env.baseUrl + "/api/users/";
            this.$axios.post(url, this.user)
            .then(()=>{
            this.successmsg= true;
            })
            .catch((err) => {
             this.errorrmsg= true;
              console.log(err);
            })
        }
        }
    }
</script>

<style scoped>
