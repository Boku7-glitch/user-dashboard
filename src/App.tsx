import {
    Box,
    Button,
    Text,
    VStack,
    Spinner,
    Card,
    CardBody,
    Heading,
} from "@chakra-ui/react";

import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, deleteUser } from "./Components/Users/users";

function App() {
    const dispatch = useDispatch();
    const { data, status } = useSelector((state) => state.users);

    return (
        <Box p={10} bg="gray.50" minH="100vh">
            <VStack spacing={6}>
                <Heading color="teal.500">User Manager</Heading>

                {console.log(data)}

                {status === "idle" && (
                    <Button
                        colorScheme="teal"
                        size="lg"
                        onClick={() => dispatch(fetchUsers())}
                    >
                        Load Users
                    </Button>
                )}

                {status === "loading" && (
                    <VStack>
                        <Spinner size="xl" color="teal.500" />
                        <Text>Loading ...</Text>
                    </VStack>
                )}

                {status === "succeeded" &&
                    data.map((user) => (
                        <Card.Root key={user.id} >
                            <CardBody>
                                <Heading size="md">{user.name}</Heading>
                                <Text>{user.email}</Text>
                                <Text>{user.phone}</Text>

                                <Button
                                    mt={3}
                                    colorScheme="red"
                                    size="sm"
                                    onClick={() => dispatch(deleteUser(user.id))}
                                >
                                    Delete
                                </Button>
                            </CardBody>
                        </Card.Root>
                    ))}
            </VStack>
        </Box>
    );
}

export default App;
