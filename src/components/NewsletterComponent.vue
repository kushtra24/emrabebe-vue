<template>
  <div class="newsletter-wrapper">
    <div class="newsletter-title">
      <h3>{{ $t('newsletter') }}</h3>
      <p>{{ $t('stayInformed') }}</p>
      <hr>
    </div>
    <form @submit.prevent="submitForm">
      <!--      <div id="mc_embed_signup">-->
      <!--        <form action="https://emrabebe.us20.list-manage.com/subscribe/post?u=bd0ec091893dc2dccbf77de8f&amp;id=44829ef67e" method="post" id="mc-embedded-subscribe-form" name="mc-embedded-subscribe-form" class="validate" target="_blank" novalidate>-->
      <!--          <div id="mc_embed_signup_scroll">-->
      <!--            <div class="form-group">-->
      <!--              <input type="email" value="" name="EMAIL" class="form-control email" id="mce-EMAIL" placeholder="email address" required>-->
      <!--            </div>-->
      <!--            &lt;!&ndash; real people should not fill this in and expect good things - do not remove this or risk form bot signups&ndash;&gt;-->
      <!--            <div style="position: absolute; left: -5000px;" aria-hidden="true"><input type="text" name="b_bd0ec091893dc2dccbf77de8f_44829ef67e" tabindex="-1" value=""></div>-->
      <!--            <div class="clear"><input type="submit" value="Subscribe" name="subscribe" id="mc-embedded-subscribe" class="btn btn-brand btn-block"></div>-->
      <!--          </div>-->
      <!--        </form>-->
      <!--      </div>-->

      <!--End mc_embed_signup-->

      <div class="form-group">
        <input type="text" placeholder="Email" name="email" class="form-control" v-model="newsletter.email">
      </div>
      <button type="submit" class="btn btn-brand btn-block"><font-awesome-icon v-if="inProgress" fas icon="cog"
          class="fa-spin"></font-awesome-icon>{{ $t('submit') }}</button>
      <span>{{ $t('BySigningUpYou') }} {{ $t('PrivacyPolicy') }}</span>

    </form>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import type { Newsletter } from "@/types/Newsletter";
import axiosClient from 'axiosClient';
import Swal from 'sweetalert2'
import { useI18n } from 'vue-i18n';

const locale = useI18n();
const newsletter = ref<Newsletter>({});
const inProgress = ref<boolean>(false);
const errorMessage = ref<string>('');

function submitForm() {
  if (newsletter.value) { return }

  inProgress.value = true;
  const url = "/api/newsletter/";
  axiosClient.post(url, newsletter.value)
    .then(() => {
      Swal.fire(
        locale.t('success'),
        locale.t('newsletterSuccess'),
        'success'
      );
      inProgress.value = false;
    })
    .catch((err) => {
      inProgress.value = false;
      if (err.response.data.message === 'EmailAlreadyExists') {
        errorMessage.value = locale.t('emailAlreadyExists');
      } else if (err.response.data.message === 'notValid') {
        errorMessage.value = locale.t('invalidEmail');
      } else {
        errorMessage.value = locale.t('SomethingWentWrong');
      }
      Swal.fire(
        locale.t('error'),
        errorMessage.value,
        'error'
      );
    })
}
</script>
