<template>
    <Toast v-if="showToast" :message="toast.message" :type="toast.type" :hasIcon="toast.hasIcon" :title="toast.title"
        class="animate-fade-down animate-once animate-duration-[1500ms] animate-delay-[250ms] animate-ease-out" />
    <div class="text-[#2E4647] w-[90%] md:w-[60%] lg:w-1/2 h-full p-4 rounded-lg bg-white grid grid-rows gap-4">
        <section>
            <h1 class="text-lg font-bold">Contate-nos</h1>
            <p class="text-sm font-light">
                Preencha o formulário abaixo para entrar em contato conosco.
            </p>
        </section>
        <div>
            <Form :validation-schema="schema" :initial-values="initialValues" @submit="onSubmit"
                @invalid-submit="onInvalidSubmit" class="flex flex-col w-full h-fit gap-4">
                <div class="grid grid-rows gap-4">
                    <section class="grid grid-rows gap-4 md:grid-cols-2">
                        <div>
                            <label for="nome" class="text-sm font-light">Nome <span
                                    class="text-[#7EA698]">*</span></label>
                            <Field id="nome" name="nome" type="text" placeholder="Nome" validate-on-input
                                class="camposEntrada" />
                            <ErrorMessage class="msg-error" name="nome" />
                        </div>

                        <div>
                            <label for="sobrenome" class="text-sm font-light">Sobrenome <span
                                    class="text-[#7EA698]">*</span></label>
                            <Field id="sobrenome" name="sobrenome" type="text" placeholder="Sobrenome"
                                class="camposEntrada" validate-on-input />
                            <ErrorMessage class="msg-error" name="sobrenome" />
                        </div>
                    </section>
                    <div>
                        <label for="email" class="text-sm font-light">E-mail <span
                                class="text-[#7EA698]">*</span></label>
                        <Field id="email" name="email" type="email" placeholder="E-mail"
class="camposEntrada"
                            validate-on-input />
                        <ErrorMessage class="msg-error" name="email" />
                    </div>
                    <div>
                        <label for="tipoContato" class="text-sm font-light">
                            Necessidade de contato <span class="text-[#7EA698]">*</span>
                        </label>

                        <Field name="tipoContato" v-slot="{ value, handleChange, errorMessage }">
                            <div class="grid grid-row md:grid-cols-2 gap-2 mt-2">
                                <BotaoRadio v-for="option in typeContact" :key="option.id" :id="option.id"
                                    :label="option.label" :isAtivo="value === option.id"
                                    @select="handleChange($event)" />
                            </div>

                            <p v-if="errorMessage" class="msg-error">{{ errorMessage }}</p>
                        </Field>

                    </div>

                    <div>
                        <label for="mensagem" class="text-sm font-light">Mensagem <span
                                class="text-[#7EA698]">*</span></label>
                        <Field id="mensagem" name="mensagem" as="textarea" placeholder="Mensagem"
                            class="w-full min-h-24 rounded-md border border-[#2E4647] p-2" validate-on-input />
                        <ErrorMessage class="msg-error" name="mensagem" />
                    </div>
                </div>

                <button type="submit"
                    class="bg-[#0A7F67] text-white w-full h-10 rounded-md hover:bg-[#0A7F67]/90 transform scale-100 hover:scale-[1.02] transition-transform duration-200">
                    Enviar
                </button>
            </Form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { Form, Field, ErrorMessage, useField } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { validatorFormularioContato } from '../schemas/validatorFormularioContato'

const showToast = ref(false)

const schema = toTypedSchema(validatorFormularioContato)

const toast = reactive({
    message: '',
    type: 'success' as 'success' | 'error',
    hasIcon: true,
    title: '',
})

const initialValues = {
    nome: '',
    sobrenome: '',
    email: '',
    mensagem: '',
}

const typeContact = [
    { id: 1, label: 'Suporte Técnico' },
    { id: 2, label: 'Informações Gerais' },
]

const { value: tipoContatoValue, setValue: setTipoContato } = useField<number | undefined>('tipoContato')

function handleSelectTipoContato(id: number) {
    setTipoContato(id)
}

function showFeedbackToast(formularioEnviado: boolean) {
    if (formularioEnviado) {
        toast.message = 'Formulário enviado com sucesso!'
        toast.type = 'success'
        toast.hasIcon = true
        toast.title = 'Formulário enviado'
    } else {
        toast.message = 'Verifique os campos do formulário e tente novamente.'
        toast.type = 'error'
        toast.hasIcon = true
        toast.title = 'Erro ao enviar formulário'
    }

    showToast.value = true

    setTimeout(() => {
        showToast.value = false
    }, 5000)
}

function onSubmit(values: ICamposForm | Record<string, unknown>) {
    console.log('Formulário enviado com sucesso!', values)

    showFeedbackToast(true)
}

function onInvalidSubmit({ values, errors, results }: InvalidSubmitContext) {
    showFeedbackToast(false)
}

interface ICamposForm {
    nome: string
    sobrenome: string
    email: string
    mensagem: string
}

interface InvalidSubmitContext {
    values: Partial<ICamposForm> | Record<string, unknown>
    errors: Record<string, string> | Record<string, unknown>
    results: Record<string, unknown> | Record<string, unknown>
}
</script>

<style scoped>
.msg-error {
    @apply text-red-500 text-xs;
}
.camposEntrada {
    @apply w-full h-10 rounded-md border border-[#2E4647] p-2;
}
</style>