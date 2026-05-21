import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions = {

    definition: {
        openapi: "3.0.0",
        info: {
            title: "User API",
            version: "1.0.0",
            description: "User Management API"
        },
        components: {
            schemas: {
                User: {

                    type: "object",
                    properties: {
                        id: {
                            type: "string",
                            example: "123"
                        },
                        name: {
                            type: "string",
                            example: "Hetvi"
                        },
                        email: {
                            type: "string",
                            example: "hetvi@gmail.com"
                        },
                        role: {
                            type: "string",
                            example: "admin"
                        },
                        createdAt: {
                            type: "string",
                            example: "2025-05-21T10:00:00.000Z"
                        }
                    }
                },
                CreateUserInput: {

                    type: "object",
                    required: [
                        "name",
                        "email",
                        "role"
                    ],
                    properties: {
                        name: {
                            type: "string",
                            example: "Hetvi"
                        },
                        email: {
                            type: "string",
                            example: "hetvi@gmail.com"
                        },
                        role: {
                            type: "string",
                            example: "admin"
                        }
                    }
                },
                UpdateUserInput: {
                
                    type: "object",
                    properties: {
                        name: {
                            type: "string",
                            example: "Hetvi"
                        },
                        email: {
                            type: "string",
                            example: "hetvi@gmail.com"
                        },
                        role: {
                            type: "string",
                            example: "admin"
                        }
                    }
                },
                ErrorResponse: {

                    type: "object",
                    properties: {
                        success: {
                            type: "boolean",
                            example: false
                        },
                        message: {
                            type: "string",
                            example: "User not found"
                        },
                        code: {
                            type: "string",
                            example: "USER_NOT_FOUND"
                        }
                    }
                },
                PaginatedResponse: {

                    type: "object",
                    properties: {
                        data: {
                            type: "array",
                            items: {
                                $ref: "#/components/schemas/User"
                            }
                        },
                        total: {
                            type: "number",
                            example: 10
                        },
                        page: {
                            type: "number",
                            example: 1
                        },
                        limit: {
                            type: "number",
                            example: 10
                        }
                    }
                }
            }
        }
    },

    apis: ["./routes/*.js"]
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);