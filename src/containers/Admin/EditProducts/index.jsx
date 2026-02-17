import React, { useState, useEffect, useRef } from 'react';
import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { Image } from "phosphor-react"
import { Container, Form, InputGroup, Label, Input, LabelUpload, Select, SubmitButton, ErrorMessage, ContainerCheckbox } from "./styles.js"
import { api } from "../../../services/api.js"
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";

const schema = yup
  .object({
    name: yup.string().required("Digite o nome do produto"),
    price: yup.number().positive().required("Digite o preço do produto"),
    category: yup.object().required("Selecione uma categoria"),
    offer: yup.boolean(),
  })


export function EditProducts() {
    const [fileName, setFileName] = useState("")
    const [categories, setCategories] = useState([])
    const fileRef = useRef(null) // 👈 ref manual para o input de arquivo

    const navigate = useNavigate();
    const { state: { product } } = useLocation();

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
        defaultValues: { // 👈 centraliza os valores iniciais aqui
            name: product.name,
            price: product.price / 100,
            category: product.category,
            offer: product.offer,
        }
    })

    const onSubmit = async (data) => {
        const productFormData = new FormData();
        productFormData.append("name", data.name);
        productFormData.append("price", data.price * 100);
        productFormData.append("category_id", data.category.id);
        productFormData.append("offer", data.offer);

        // 👇 usa o ref para pegar o arquivo diretamente do DOM
        const file = fileRef.current?.files[0];
        if (file) {
            productFormData.append("file", file);
        }

        await toast.promise(
            api.put(`/products/${product.id}`, productFormData).then(() => {
                setTimeout(() => {
                    navigate('/admin/produtos');
                }, 2000);
            }),
            {
                pending: "Atualizando produto...",
                success: "Produto atualizado com sucesso!",
                error: "Erro ao atualizar produto.",
            }
        );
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
                    <LabelUpload>
                        <Image />
                        {/* 👇 ref manual, completamente fora do register */}
                        <input
                            type="file"
                            ref={fileRef}
                            accept="image/png, image/jpeg"
                            onChange={(e) => setFileName(e.target.files[0]?.name)}
                        />
                        {fileName || "Upload do Produto"}
                    </LabelUpload>
                </InputGroup>

                <InputGroup>
                    <Label>Categoria</Label>
                    <Controller name="category" control={control} render={({ field }) => (
                        <Select {...field} options={categories} getOptionLabel={(category) => category.name} getOptionValue={(category) => category.id} placeholder="Selecione uma categoria" menuPortalTarget={document.body} />
                    )} />
                </InputGroup>

                <InputGroup>
                    <ContainerCheckbox>
                        <input type='checkbox' {...register("offer")} />
                        <Label>Produto em oferta?</Label>
                    </ContainerCheckbox>
                </InputGroup>

                <SubmitButton type="submit">Atualizar Produto</SubmitButton>
            </Form>
        </Container>
    )
}