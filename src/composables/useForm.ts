import { ref, provide, inject, type Ref } from 'vue';
import { z } from 'zod';

const FORM_ERRORS_KEY = Symbol('FORM_ERRORS');

export function useForm<T extends Record<string, any>>(schema: z.ZodSchema<T>, initialData: T) {
    const data = ref<T>({ ...initialData }) as Ref<T>;
    const errors = ref<Record<string, string>>({});

    const validate = () => {
        errors.value = {};
        const result = schema.safeParse(data.value);
        if (!result.success) {
            result.error.issues.forEach((issue) => {
                if (issue.path[0]) {
                    errors.value[issue.path[0].toString()] = issue.message;
                }
            });
            return false;
        }
        return true;
    };

    // Provide the errors to child components (inputs)
    provide(FORM_ERRORS_KEY, errors);

    return {
        data,
        errors,
        validate
    };
}

export function useFormErrors() {
    return inject<Ref<Record<string, string>>>(FORM_ERRORS_KEY, ref({}));
}
