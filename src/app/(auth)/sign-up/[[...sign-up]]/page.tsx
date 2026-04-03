import { SignUp } from "@clerk/nextjs";
import { Center, Box } from "@chakra-ui/react";

export default function SignUpPage() {
  return (
    <Center minH="100vh" bg="stone.50">
      <Box>
        <SignUp />
      </Box>
    </Center>
  );
}
