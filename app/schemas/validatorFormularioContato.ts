import * as z from "zod";
import {
  NOME_INVALIDO,
  EMAIL_INVALIDO,
  MENSAGEM_INVALIDA,
  CAMPO_OBRIGATORIO,
  TIPO_CONTATO_INVALIDO,
} from "./MsgformularioContato";

export const validatorFormularioContato = z.object({
  nome: z
    .string()
    .min(1, { message: CAMPO_OBRIGATORIO })
    .min(3, { message: NOME_INVALIDO }),

  sobrenome: z
    .string()
    .min(1, { message: CAMPO_OBRIGATORIO })
    .min(3, { message: NOME_INVALIDO }),

  email: z
    .string()
    .min(1, { message: CAMPO_OBRIGATORIO })
    .email({ message: EMAIL_INVALIDO }),

  tipoContato: z
    .number({ required_error: TIPO_CONTATO_INVALIDO })
    .int()
    .positive({ message: TIPO_CONTATO_INVALIDO }),

  mensagem: z
    .string()
    .min(1, { message: CAMPO_OBRIGATORIO })
    .min(10, { message: MENSAGEM_INVALIDA }),
});
