/////////////////////////////////////////////////////////////////////////////
//////////////////////   get users
/**
 * @swagger
 * /users:
 *   get:
 *     summary:
 *       Get all users
 *     tags:
 *       - Users
 *
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: number
 *         example: 1
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: number
 *         example: 10
 *
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *         example: admin
 *
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         example: hetvi
 *
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         example: name
 *
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *         example: asc
 *
 *     responses:
 *       200:
 *         description:
 *           Users fetched successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedResponse'
 */
////////////////////////////////////////////////////////////////////////////////
///////////////////////////////////   create new user
/**
 * @swagger
 * /users:
 *   post:
 *     summary:
 *       Create a new user
 *
 *     tags:
 *       - Users
 *
 *     requestBody:
 *       required: true
 *
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateUserInput'
 *
 *     responses:
 *       201:
 *         description:
 *           User created successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *
 *       409:
 *         description:
 *           Email already exists
 *
 *       422:
 *         description:
 *           Validation error
 */

///////////////////////////////////////////////////////////////////////////////////////
///////////////////////////////   get user from id
/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary:
 *       Get user by ID
 *
 *     tags:
 *       - Users
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *
 *         schema:
 *           type: string
 *
 *         example: 123
 *
 *     responses:
 *       200:
 *         description:
 *           User fetched successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *
 *       404:
 *         description:
 *           User not found
 */

//////////////////////////////////////////////////////////////////////////////////
///////////////////////////// update user

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary:
 *       Update user by ID
 *
 *     tags:
 *       - Users
 *
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *
 *         schema:
 *           type: string
 *
 *         example: 123
 *
 *     requestBody:
 *       required: true
 *
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateUserInput'
 *
 *     responses:
 *       200:
 *         description:
 *           User updated successfully
 *
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/User'
 *
 *       400:
 *         description:
 *           Empty body
 *
 *       404:
 *         description:
 *           User not found
 *
 *       422:
 *         description:
 *           Validation error
 */

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////// delete user

/**
 * @swagger
 *
 * /users/{id}:
 *
 *   delete:
 *
 *     summary:
 *       Delete user by ID
 *
 *     tags:
 *       - Users
 *
 *     parameters:
 *
 *       - in: path
 *
 *         name: id
 *
 *         required: true
 *
 *         schema:
 *
 *           type: string
 *
 *         example: 123
 *
 *     responses:
 *
 *       204:
 *
 *         description:
 *           User deleted successfully
 *
 *       404:
 *
 *         description:
 *           User not found
 */