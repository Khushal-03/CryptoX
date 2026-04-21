import { Avatar, Box, Stack, Text, VStack } from "@chakra-ui/react";
import React from "react";
import founder from "../assets/khushalProfile.jpeg";

const Footer = () => {
  return (
    <Box
      bgColor={"#2B6CB0"}
      color={"whiteAlpha.700"}
      minH={"48"}
      px={"16"}
      py={["16", "8"]}
    >
      <Stack direction={["column", "row"]} h={"full"} alignItems={"center"}>
        <VStack w={"full"} alignItems={["center", "flex-start"]}>
          <Text fontWeight={"bold"}>About Us</Text>
          <Text
            fontSize={"sm"}
            letterSpacing={"widest"}
            textAlign={["center", "left"]}
          >
            👋 Hi there! I'm Khushal Wadile, a passionate B.E student
            specializing in Computer Science at shree Jay Kumar Rawal Institute Of Technology. 
          </Text>
        </VStack>

        <VStack>
          <Avatar boxSize={"28"} mt={["4", "0"]} src={founder} />
          <Text>Khushal Wadile</Text>
        </VStack>
      </Stack>
    </Box>
  );
};

export default Footer;
