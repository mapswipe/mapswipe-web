<script lang="ts">
import { defineComponent } from 'vue'
import OptionButton from '@/components/OptionButton.vue'

export default defineComponent({
  components: {
    optionButton: OptionButton,
  },
  props: {
    mission: {
      type: String,
      required: true,
    },
    options: {
      type: Array,
      required: true,
    },
    hasPreImagery: {
      type: Boolean,
    },
  },
})
</script>

<template>
  <v-card-text>
    <template v-if="hasPreImagery">
      <div class="text-h6">{{ $t('validateProjectInstructions.compareTitle') }}</div>
      <div class="text-p">{{ $t('validateProjectInstructions.compareDescription') }}</div>
      <v-row align="center" dense>
        <v-col cols="auto" class="mt-5 mr-4">
          <v-btn color="primary" icon="mdi-dock-left" size="small" variant="text" />
        </v-col>
        <v-col class="mt-5">
          <strong>{{ $t('validateProject.before') }}:</strong>
          {{ $t('validateProjectInstructions.beforeDescription') }}
        </v-col>
      </v-row>
      <v-row align="center" dense>
        <v-col cols="auto" class="mt-5 mr-4">
          <v-btn color="primary" icon="mdi-dock-right" size="small" variant="text" />
        </v-col>
        <v-col class="mt-5">
          <strong>{{ $t('validateProject.after') }}:</strong>
          {{ $t('validateProjectInstructions.afterDescription') }}
        </v-col>
      </v-row>
      <v-row align="center" dense>
        <v-col cols="auto" class="mt-5 mr-4">
          <v-btn color="primary" icon="mdi-square-outline" size="small" variant="text" />
        </v-col>
        <v-col class="mt-5">{{ $t('validateProjectInstructions.compareReference') }}</v-col>
      </v-row>
    </template>

    <div class="text-h6" :class="{ 'mt-10': hasPreImagery }">
      {{ $t('projectInstructions.classifyTitle') }}
    </div>
    <div class="text-p">{{ mission }} {{ $t('projectInstructions.classifyInstruction') }}.</div>
    <v-row v-for="(option, optionIndex) in options" :key="optionIndex" align="center" dense>
      <v-col cols="auto" class="mt-5 mr-4">
        <option-button :option="option" :only-icon="true" />
      </v-col>
      <v-col class="mt-5">{{
        [option.title, option.description].filter(Boolean).join(': ')
      }}</v-col>
    </v-row>

    <div class="text-h6 mt-10">{{ $t('projectInstructions.toggleOpacityTitle') }}</div>
    <div class="text-p mt-2">
      <v-row align="center" dense>
        <v-col cols="auto" class="mr-4">
          <v-btn color="primary" icon="mdi-eye" size="small" variant="text"> </v-btn>
        </v-col>
        <v-col>
          {{ $t('projectInstructions.toggleOpacityInstruction') }}.
          <template v-if="hasPreImagery">
            {{ $t('validateProjectInstructions.toggleOpacityBothImages') }}
          </template>
        </v-col>
      </v-row>
    </div>

    <template v-if="hasPreImagery">
      <div class="text-h6 mt-10">{{ $t('validateProjectInstructions.zoomTitle') }}</div>
      <div class="text-p mt-2">
        <v-row align="center" dense>
          <v-col cols="auto" class="mr-4">
            <v-btn color="primary" icon="mdi-plus" class="mr-2" size="small" variant="text" />
            <v-btn color="primary" icon="mdi-minus" size="small" variant="text" />
          </v-col>
          <v-col>{{ $t('validateProjectInstructions.zoomInstruction') }}</v-col>
        </v-row>
      </div>
    </template>

    <div class="text-h6 mt-10">{{ $t('projectInstructions.resetTitle') }}</div>
    <div class="text-p mt-2">
      <v-row align="center" dense>
        <v-col cols="auto" class="mr-4">
          <v-btn
            :title="$t('tileMap.resetView')"
            color="primary"
            icon="mdi-fit-to-screen-outline"
            size="small"
            variant="text"
          >
          </v-btn>
        </v-col>
        <v-col>{{
          hasPreImagery
            ? $t('validateProjectInstructions.resetBothImages')
            : $t('projectInstructions.resetInstruction')
        }}</v-col>
      </v-row>
    </div>

    <div class="text-h6 mt-10">{{ $t('projectInstructions.useButtonsToNavigate') }}</div>
    <div class="text-p mt-2">
      <v-row class="align-center" dense>
        <v-col cols="auto" class="mr-4">
          <v-btn icon="mdi-chevron-left" color="secondary" class="mr-2" variant="text" />
          <v-btn icon="mdi-chevron-right" color="secondary" variant="text" />
        </v-col>
        <v-col>{{ $t('projectInstructions.move') }}</v-col>
      </v-row>
    </div>

    <div class="text-h6 mt-10">{{ $t('projectInstructions.saveYourAnswers') }}</div>
    <div class="text-p mt-2">
      <v-row class="align-center" dense>
        <v-col cols="auto" class="mr-4">
          <v-btn icon="mdi-content-save" color="primary" variant="text" />
        </v-col>
        <v-col>{{ $t('validateProjectInstructions.seenAll') }}</v-col>
      </v-row>
    </div>
    <div class="text-h6 mt-10">{{ $t('projectInstructions.dontWorry') }}</div>
    <div class="text-p">{{ $t('projectInstructions.everyTaskIsViewedBy') }}.</div>
  </v-card-text>
</template>

<style scoped></style>
