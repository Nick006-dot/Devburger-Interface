import React, { useState, useEffect } from 'react';
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Image } from "phosphor-react"
import { Container, Form, InputGroup, Label, Input, LabelUpload, Select, SubmitButton, ErrorMessage, ContainerCheckbox } from "./styles.js"
import { toast } from "react-toastify";
import { api } from "../../../services/api.js"

const schema = yup.object({
  name: yup.string().required("Digite o nome do produto"),
  price: yup
    .number()
    .typeError("Digite um número válido")
    .positive("O preço deve ser positivo")
    .required("Digite o preço do produto"),
  category: yup
    .object()
    .nullable()
    .required("Selecione uma categoria"),
  offer: yup.boolean().default(false),
  file: yup
    .mixed()
    .required("Escolha um arquivo para continuar")
    .test("fileSize", "Carregue arquivos até 5MB", (value) =>
      value?.[0]?.size <= 5000000
    )
    .test(
      "type",
      "Tipo de arquivo não suportado",
      (value) =>
        value?.[0] &&
        ["image/jpeg", "image/png", "image/jpg"].includes(value[0].type)
    ),
})


export function NewProduct() {
    const [fileName, setFileName] = React.useState(null)
    const [categories, setCategories] = React.useState([])

    useEffect(() => {
        async function loadCategories() {
            const { data } = await api.get('/categories');

            setCategories(data);
        }

        loadCategories();
    }, [])

    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = async (data) => {
        const productFormData = new FormData();
        productFormData.append("name", data.name);
        productFormData.append("price", data.price * 100);
        productFormData.append("category_id", data.category.id);
        productFormData.append("file", data.file[0]);
        productFormData.append("offer", data.offer);

        await toast.promise(
            api.post("/products", productFormData,), {
                pending: "Adicionando novo produto...",
                success: "Produto adicionado com sucesso!",
                error: "Erro ao adicionar produto.",
            });

    }

    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome</Label>
                    <Input type="text" {...register("name")} />
                    <ErrorMessage>{errors?.name?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input type="number" {...register("price")} />
                    <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <ContainerCheckbox>
                        <input type='checkbox' {...register("offer")} />
                        <Label>Produto em oferta?</Label>
                    </ContainerCheckbox>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <Image />
                        <input type="file" {...register("file")} accept="image/png, image/jpeg" onChange={(value) => {
                            setFileName(value.target.files[0]?.name);
                            register("file").onChange(value);
                        }} />
                        {fileName || "Upload do Produto"}
                    </LabelUpload>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria</Label>
                    <Controller name="category" control={control} render={({ field }) => (
                        <Select {...field} options={categories} getOptionLabel={(category) => category.name} getOptionValue={(category) => category.id} placeholder="Selecione uma categoria" menuPortalTarget={document.body} />
                    )} />
                    <ErrorMessage>{errors?.category?.message}</ErrorMessage>
                </InputGroup>

                <SubmitButton type="submit">Adicionar Produto</SubmitButton>
            </Form>
        </Container>
    )
}