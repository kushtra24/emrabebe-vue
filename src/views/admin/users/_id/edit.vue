<template>
    <div class="container">
        <div class="alert alert-success" v-if="editmsg">User Edited Successfully</div>
        <h3><strong>Edit User</strong></h3>
        <form @submit.prevent="edituser">
        <div class="row">

            <div class="col-md-8">
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Emri" v-model="user.name">
            </div>
            </div>

            <div class="col-md-8">
            <div class="form-group">
                <input type="email" class="form-control" placeholder="E-mail" v-model="user.email">
            </div>
            </div>

            <div class="col-md-8">
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Role" v-model="user.role">
            </div>
            </div>

            <div>
            <button type="submit" class="btn btn-dark">Confirm</button>
            </div>

        </div>
        </form>

    </div>

</template>




<script>
    export default {

        name: "edit-user",
        layout: "adminPanel",
        middleware: "auth",

        data(){
            return{
            id: this.$route.params.id,
            user: {},
            editmsg: false
            }
        },
        methods: {
            edituser (){
            const url = process.env.baseUrl + "/api/users/";
            this.$axios.put(url + this.id, this.user)
            .then(()=>{
            this.editmsg = true;
            })
            .catch((err) => {

              console.log(err);
            })
        },

        },

         fetch(){
            const url = process.env.baseUrl + "/api/users/";
            this.$axios.get(url + this.id)
            .then((rez)=>{
                this.user=rez.data
                cosole.log(rez.data)
            })
            .catch((goxhda)=>{
                console.log("ka has sharra ne goxht", goxhda);
            })

        }
    }

</script>

<style scoped>
